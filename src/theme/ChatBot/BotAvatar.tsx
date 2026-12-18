import React from 'react';
import styles from './styles.module.css';

interface BotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Custom SVG assistant avatar shared by the header, empty state, and replies.
 * Uses currentColor over a gradient tile so it works in both themes.
 */
export function BotAvatar({ size = 'md' }: BotAvatarProps): React.JSX.Element {
  const sizeClass = size === 'lg' ? styles.botAvatarLg : size === 'sm' ? styles.botAvatarSm : styles.botAvatarMd;
  return (
    <span className={`${styles.botAvatar} ${sizeClass}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4.5" y="7.5" width="15" height="11.5" rx="3.5" />
        <path d="M12 3.4v4.1" />
        <circle cx="12" cy="2.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="9.2" cy="13" r="1.25" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="13" r="1.25" fill="currentColor" stroke="none" />
        <path d="M9.4 16.1c1.6.9 3.6.9 5.2 0" />
        <path d="M2.5 11.5v3M21.5 11.5v3" />
      </svg>
    </span>
  );
}
