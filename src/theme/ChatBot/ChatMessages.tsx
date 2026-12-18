import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';
import { useChatBot } from './index';
import { BotAvatar } from './BotAvatar';
import type { ChatSession, ChatTurn, Citation } from './types';

interface ChatMessagesProps {
  session: ChatSession | null;
}

const SUGGESTIONS = [
  'What is Physical AI?',
  'Explain ROS 2 nodes & topics',
  'Compare Gazebo vs NVIDIA Isaac',
  'What are VLA models?',
];

function CitationPill({ citation }: { citation: Citation }): React.JSX.Element {
  // url_fragment from backend is like "/module-1-ros2/week-3-5"
  // Docusaurus serves docs at /docs/ under the site baseUrl
  const href = useBaseUrl(`/docs${citation.url_fragment}`);
  return (
    <a
      href={href}
      className={styles.citationPill}
      title={`${citation.chapter_title} — ${citation.section_title} (score: ${citation.relevance_score.toFixed(2)})`}
    >
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 4.9" />
        <path d="M14 11a5 5 0 0 0-7.1 0l-2.4 2.4a5 5 0 0 0 7.1 7.1L13 19.1" />
      </svg>
      <span>{citation.section_title || citation.chapter_title}</span>
    </a>
  );
}

function AssistantTurn({ turn }: { turn: ChatTurn }): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(turn.answer);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts; fail quietly.
    }
  }

  return (
    <div className={styles.turnWrapper}>
      {/* User query */}
      <div className={styles.userRow}>
        <div className={styles.userBubble}>
          <p className={styles.userText}>{turn.query}</p>
          {turn.scope === 'selected_text' && (
            <span className={styles.scopeBadge}>Selected text</span>
          )}
        </div>
      </div>

      {/* AI answer */}
      <div className={styles.aiRow}>
        <BotAvatar size="sm" />
        <div className={styles.aiBubble}>
          <div className={styles.aiHeader}>
            <span className={styles.aiMeta}>
              <span className={styles.aiName}>Physical AI Assistant</span>
              {turn.grounding === 'local' && (
                <span
                  className={styles.groundingBadge}
                  title="The live AI service was unavailable, so this answer came from the textbook's built-in local index."
                >
                  Textbook index
                </span>
              )}
            </span>
            <button
              type="button"
              className={`${styles.copyBtn} ${copied ? styles.copyBtnDone : ''}`}
              onClick={handleCopy}
              aria-label={copied ? 'Response copied' : 'Copy response'}
              title={copied ? 'Copied!' : 'Copy response'}
            >
              {copied ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className={styles.markdownBody}>
            <ReactMarkdown
              components={{
                code({ node, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const codeText = String(children).replace(/\n$/, '');
                  const inline = !match && !codeText.includes('\n');
                  return inline ? (
                    <code className={styles.inlineCode} {...props}>
                      {children}
                    </code>
                  ) : (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match?.[1] ?? 'text'}
                      PreTag="div"
                      customStyle={{
                        margin: '0.6rem 0',
                        borderRadius: '10px',
                        fontSize: '12.5px',
                        background: '#0b1020',
                        border: '1px solid rgba(148, 163, 184, 0.16)',
                      }}
                    >
                      {codeText}
                    </SyntaxHighlighter>
                  );
                },
              }}
            >
              {turn.answer}
            </ReactMarkdown>
          </div>

          {/* Citations */}
          {turn.citations.length > 0 && (
            <div className={styles.citations}>
              <span className={styles.citationsLabel}>Sources</span>
              <div className={styles.citationPills}>
                {turn.citations.map((c: Citation) => (
                  <CitationPill key={c.chunk_id} citation={c} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ChatMessages({ session }: ChatMessagesProps): React.JSX.Element {
  const { isLoading, ask, setScope } = useChatBot();
  const bottomRef = useRef<HTMLDivElement>(null);
  const turns = session?.turns ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns.length, isLoading]);

  function handleSuggestion(prompt: string) {
    setScope('global');
    void ask(prompt, { scope: 'global' });
  }

  return (
    <div className={styles.messagesScroll}>
      {turns.length === 0 ? (
        <div className={styles.emptyChat}>
          <BotAvatar size="lg" />
          <h2 className={styles.emptyChatHeading}>
            Hi! I&apos;m your Physical AI study companion.
          </h2>
          <p className={styles.emptyChatTip}>
            Ask anything about the textbook or highlight text on any page to ask AI.
          </p>
          {!isLoading && (
            <div className={styles.suggestionGrid}>
              {SUGGESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className={styles.suggestionChip}
                  onClick={() => handleSuggestion(prompt)}
                >
                  <span>{prompt}</span>
                  <span className={styles.suggestionArrow} aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.messages}>
          {turns.map((turn) => (
            <AssistantTurn key={turn.id} turn={turn} />
          ))}
        </div>
      )}

      {isLoading && (
        <div className={styles.thinkingRow} role="status" aria-live="polite">
          <BotAvatar size="sm" />
          <div className={styles.thinkingCard}>
            <span className={styles.thinkingLabel}>Thinking…</span>
            <span className={styles.thinkingDots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
