import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { ChatSession, ChatTurn, Citation } from './types';
import { ChatOrb } from './ChatOrb';
import { ChatModal } from './ChatModal';
import { useSessionStorage } from './useSessionStorage';
import { API_BASE_URL } from '../../config/api';
import {
  isDegradedBackendAnswer,
  retrieveLocalAnswer,
} from './localFallback';
import styles from './styles.module.css';

// ─── Context ────────────────────────────────────────────────────────────────

type ChatScope = 'global' | 'selected_text';

interface AskOptions {
  scope?: ChatScope;
}

/**
 * ChatBot context + provider.
 *
 * Shares open/closed state, persisted sessions, loading/error state, the
 * current scope ('global' book vs 'selected_text') and the `ask` action across
 * the orb, modal, composer, empty-state suggestions, and selection pill.
 */
interface ChatBotContextValue {
  isOpen: boolean;
  sessions: ChatSession[];
  setSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  currentSessionId: string | null;
  setCurrentSessionId: React.Dispatch<React.SetStateAction<string | null>>;
  scope: ChatScope;
  setScope: React.Dispatch<React.SetStateAction<ChatScope>>;
  selectedText: string;
  setSelectedText: React.Dispatch<React.SetStateAction<string>>;
  isLoading: boolean;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  ask: (question: string, options?: AskOptions) => Promise<boolean>;
  toggle: () => void;
  close: () => void;
}

const ChatBotContext = createContext<ChatBotContextValue | null>(null);

// The live backend is always tried first, but we never keep the reader waiting
// indefinitely: after this timeout the local textbook index answers instead.
const LIVE_REQUEST_TIMEOUT_MS = 18000;

interface LiveChatResponse {
  session_id: string;
  turn_id?: string;
  answer: string;
  citations?: Citation[];
}

async function requestLiveAnswer(
  query: string,
  scope: ChatScope,
  selectedText?: string,
  sessionId?: string | null,
): Promise<LiveChatResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), LIVE_REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        scope,
        selected_text: selectedText,
        session_id: sessionId ?? undefined,
      }),
      signal: controller.signal,
    });

    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const data = (await res.json()) as Partial<LiveChatResponse>;

    // A 200 response with a truncated body or the backend's generic
    // "service unavailable" message is treated as unavailable so the local
    // textbook index can answer instead of showing a dead-end error.
    if (
      !data ||
      typeof data.session_id !== 'string' ||
      typeof data.answer !== 'string' ||
      isDegradedBackendAnswer(data.answer)
    ) {
      throw new Error('The live assistant is temporarily unavailable.');
    }

    return {
      session_id: data.session_id,
      turn_id: data.turn_id,
      answer: data.answer,
      citations: data.citations ?? [],
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

/** Access the chatbot context; throws if used outside <ChatBot>. */
export function useChatBot(): ChatBotContextValue {
  const ctx = useContext(ChatBotContext);
  if (!ctx) throw new Error('useChatBot must be used within ChatBot');
  return ctx;
}

// ─── Main Component ──────────────────────────────────────────────────────────

/**
 * ChatBot root. Renders the floating orb, the modal when open, and a
 * contextual "Ask about this" pill whenever the reader highlights text.
 */
export default function ChatBot(): React.JSX.Element {
  const { loadSessions, saveSession } = useSessionStorage();
  const [isOpen, setIsOpen] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>(() => loadSessions());
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [scope, setScope] = useState<ChatScope>('global');
  const [selectedText, setSelectedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Floating "Ask about this" button state
  const [selectionPos, setSelectionPos] = useState<{ top: number; left: number } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const toggle = useCallback(() => setIsOpen((v) => !v), []);
  const close = useCallback(() => {
    setIsOpen(false);
    setError(null);
  }, []);

  // ─── Ask the assistant ────────────────────────────────────────────────────
  const ask = useCallback(
    async (question: string, options?: AskOptions): Promise<boolean> => {
      const trimmed = question.trim();
      if (!trimmed || isLoading) return false;

      const requestScope = options?.scope ?? scope;
      const requestSelectedText =
        requestScope === 'selected_text' ? selectedText : undefined;

      setError(null);
      setIsLoading(true);

      try {
        let answer: string;
        let citations: Citation[];
        let grounding: 'live' | 'local' = 'live';
        let backendSessionId: string | null = null;
        let backendTurnId: string | null = null;

        try {
          const live = await requestLiveAnswer(
            trimmed,
            requestScope,
            requestSelectedText,
            currentSessionId,
          );
          answer = live.answer;
          citations = live.citations ?? [];
          backendSessionId = live.session_id;
          backendTurnId = live.turn_id ?? null;
        } catch {
          // Live RAG backend is offline or degraded: answer from the built-in
          // textbook index so the reader still gets a grounded, cited reply.
          const local = retrieveLocalAnswer(trimmed, {
            scope: requestScope,
            selectedText: requestSelectedText,
          });
          answer = local.answer;
          citations = local.citations;
          grounding = 'local';
        }

        const now = new Date().toISOString();
        const existing =
          grounding === 'live'
            ? sessions.find((s) => s.id === backendSessionId)
            : currentSessionId
              ? sessions.find((s) => s.id === currentSessionId)
              : undefined;
        const sessionId = existing?.id ?? backendSessionId ?? `local-${Date.now()}`;

        const turn: ChatTurn = {
          id: backendTurnId ?? `turn-${Date.now()}`,
          query: trimmed,
          answer,
          citations,
          scope: requestScope,
          timestamp: now,
          grounding,
        };

        if (existing) {
          const updated: ChatSession = {
            ...existing,
            updated_at: now,
            turns: [...existing.turns, turn],
          };
          saveSession(updated);
          setSessions(sessions.map((s) => (s.id === sessionId ? updated : s)));
        } else {
          const newSession: ChatSession = {
            id: sessionId,
            title: trimmed.slice(0, 40),
            created_at: now,
            updated_at: now,
            turns: [turn],
          };
          saveSession(newSession);
          setCurrentSessionId(sessionId);
          setSessions([newSession, ...sessions]);
        }
        return true;
      } catch (err) {
        setError(
          err instanceof Error && err.message
            ? err.message
            : 'Unknown error. Please retry.',
        );
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [currentSessionId, isLoading, saveSession, scope, selectedText, sessions],
  );

  // ─── Selected text detection ───────────────────────────────────────────────
  useEffect(() => {
    function handleSelectionChange() {
      const sel = window.getSelection();
      const text = sel?.toString().trim() ?? '';
      if (text.length > 0 && !isOpen) {
        setSelectedText(text);
        try {
          const range = sel!.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setSelectionPos({
            top: rect.bottom + window.scrollY + 8,
            left: rect.left + window.scrollX,
          });
        } catch {
          setSelectionPos(null);
        }
      } else {
        setSelectionPos(null);
      }
    }

    document.addEventListener('mouseup', handleSelectionChange);
    document.addEventListener('touchend', handleSelectionChange);
    return () => {
      document.removeEventListener('mouseup', handleSelectionChange);
      document.removeEventListener('touchend', handleSelectionChange);
    };
  }, [isOpen]);

  function handleAskAboutSelection() {
    setScope('selected_text');
    setSelectionPos(null);
    setIsOpen(true);
    // Focus input after modal opens
    setTimeout(() => inputRef.current?.focus(), 150);
  }

  const contextValue: ChatBotContextValue = {
    isOpen,
    sessions,
    setSessions,
    currentSessionId,
    setCurrentSessionId,
    scope,
    setScope,
    selectedText,
    setSelectedText,
    isLoading,
    error,
    setError,
    ask,
    toggle,
    close,
  };

  return (
    <ChatBotContext.Provider value={contextValue}>
      {/* Floating "Ask about this" pill */}
      {selectionPos && (
        <button
          type="button"
          onClick={handleAskAboutSelection}
          className={styles.selectionPill}
          style={{ top: selectionPos.top, left: selectionPos.left }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          </svg>
          Ask about this
        </button>
      )}

      <ChatOrb onClick={toggle} isOpen={isOpen} />
      {isOpen && <ChatModal inputRef={inputRef} />}
    </ChatBotContext.Provider>
  );
}
