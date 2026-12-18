import React, { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { useChatBot } from './index';
import { ChatHistory } from './ChatHistory';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { BotAvatar } from './BotAvatar';

interface ChatModalProps {
  inputRef: React.RefObject<HTMLTextAreaElement>;
}

/**
 * Chat modal shell: header, collapsible history sidebar, transcript, and input.
 *
 * Closes on Escape or an overlay click, and moves focus to the textarea on
 * open so keyboard users can start typing immediately.
 */
export function ChatModal({ inputRef }: ChatModalProps): React.JSX.Element {
  const {
    close,
    currentSessionId,
    sessions,
    setCurrentSessionId,
    setScope,
    setError,
  } = useChatBot();
  const [showHistory, setShowHistory] = useState(false);

  const currentSession = sessions.find((s) => s.id === currentSessionId) ?? null;

  // Close on Escape and focus the input once the dialog is mounted.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('keydown', onKey);
    inputRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [close, inputRef]);

  function handleNewChat() {
    setCurrentSessionId(null);
    setScope('global');
    setError(null);
    setShowHistory(false);
    inputRef.current?.focus();
  }

  return (
    <div
      className={styles.modalOverlay}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className={`${styles.modal} ${styles.glass}`}
        role="dialog"
        aria-modal="true"
        aria-label="Physical AI Assistant"
      >
        {/* Header */}
        <header className={styles.modalHeader}>
          <div className={styles.headerIdentity}>
            <BotAvatar size="md" />
            <div className={styles.headerText}>
              <span className={styles.modalTitle}>Physical AI Assistant</span>
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                Online • RAG Grounded
              </span>
            </div>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={`${styles.iconBtn} ${showHistory ? styles.iconBtnActive : ''}`}
              onClick={() => setShowHistory((v) => !v)}
              aria-label="Toggle chat history"
              aria-pressed={showHistory}
              title="Chat history"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
                <path d="M12 7v5l3.2 1.9" />
              </svg>
            </button>

            <button
              type="button"
              className={styles.newChatHeaderBtn}
              onClick={handleNewChat}
              title="Start a new chat"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className={styles.newChatLabel}>New chat</span>
            </button>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={close}
              aria-label="Close assistant"
              title="Close"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </header>

        {/* Body */}
        <div className={styles.modalBody}>
          {/* History sidebar */}
          <aside
            className={`${styles.historySidebar} ${showHistory ? styles.historyVisible : ''}`}
            aria-hidden={!showHistory}
          >
            <ChatHistory onClose={() => setShowHistory(false)} />
          </aside>

          {/* Main chat area */}
          <div className={styles.chatArea}>
            <ChatMessages session={currentSession} />
            <ChatInput inputRef={inputRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
