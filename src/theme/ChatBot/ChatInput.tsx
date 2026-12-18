import React, { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { useChatBot } from './index';

interface ChatInputProps {
  inputRef: React.RefObject<HTMLTextAreaElement>;
}

/**
 * Chat composer: rounded pill with a scope badge, auto-expanding textarea,
 * send button, and inline error banner.
 *
 * Submission is delegated to the shared `ask` action in the ChatBot context so
 * empty-state suggestion chips and the composer follow the same code path.
 */
export function ChatInput({ inputRef }: ChatInputProps): React.JSX.Element {
  const { scope, setScope, selectedText, isLoading, error, setError, ask } = useChatBot();
  const [query, setQuery] = useState('');

  // Auto-grow the textarea up to the CSS max-height, then reset when cleared.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
  }, [query, inputRef]);

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;
    const ok = await ask(trimmed);
    if (ok) setQuery('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  }

  function toggleScope() {
    if (scope === 'global') {
      if (!selectedText) {
        setError('Highlight text on the page first, then switch to Selected Text mode.');
        return;
      }
      setScope('selected_text');
    } else {
      setScope('global');
    }
    setError(null);
  }

  return (
    <div className={styles.inputArea}>
      {error && (
        <div className={styles.errorMsg} role="alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16.5v.01" />
          </svg>
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className={styles.errorDismiss}
            aria-label="Dismiss error"
          >
            ✕
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.composer}>
        <textarea
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about the textbook…"
          rows={1}
          maxLength={1000}
          disabled={isLoading}
          className={styles.textarea}
          aria-label="Ask the Physical AI Assistant"
        />

        <div className={styles.composerFooter}>
          <button
            type="button"
            onClick={toggleScope}
            className={`${styles.scopeToggle} ${scope === 'selected_text' ? styles.scopeSelected : styles.scopeGlobal}`}
            title={
              scope === 'global'
                ? 'Search the whole book'
                : 'Answer using the text you highlighted'
            }
          >
            {scope === 'global' ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 17v5M9 10.8a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.1" />
                <circle cx="12" cy="18" r=".5" fill="currentColor" />
              </svg>
            )}
            <span>{scope === 'global' ? 'Global Book' : 'Selected Text'}</span>
          </button>

          <span className={styles.composerHint}>
            {isLoading ? 'Thinking…' : 'Enter to send'}
          </span>

          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className={styles.sendBtn}
            aria-label="Send message"
          >
            {isLoading ? (
              <span className={styles.spinner} />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
              </svg>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
