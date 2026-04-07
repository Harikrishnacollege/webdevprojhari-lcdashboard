import React from 'react';
import './EmptyState.css';

export default function EmptyState({ onReset }) {
  return (
    <div className="empty-state fade-in-up">
      <div className="empty-state__art" aria-hidden="true">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="56" stroke="var(--border-mid)" strokeWidth="1.5" strokeDasharray="6 4"/>
          <rect x="28" y="32" width="64" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-mid)" strokeWidth="1.5"/>
          <rect x="36" y="42" width="30" height="4" rx="2" fill="var(--border-strong)"/>
          <rect x="36" y="50" width="48" height="4" rx="2" fill="var(--border-subtle)"/>
          <rect x="36" y="58" width="20" height="4" rx="2" fill="var(--border-subtle)"/>
          <rect x="52" y="76" width="16" height="6" rx="2" fill="var(--bg-elevated)" stroke="var(--border-mid)" strokeWidth="1.5"/>
          <rect x="44" y="82" width="32" height="4" rx="2" fill="var(--bg-elevated)" stroke="var(--border-mid)" strokeWidth="1.5"/>
          <circle cx="78" cy="50" r="14" fill="var(--bg-base)" stroke="var(--accent-1)" strokeWidth="2"/>
          <line x1="88" y1="60" x2="96" y2="68" stroke="var(--accent-1)" strokeWidth="2.5" strokeLinecap="round"/>
          <text x="73" y="55" fill="var(--accent-1)" fontSize="14" fontWeight="bold" fontFamily="monospace">?</text>
        </svg>
      </div>

      <h3 className="empty-state__title">No problems found</h3>
      <p className="empty-state__desc">
        Your current filters returned zero results.<br/>
        Try adjusting difficulty, tags, or search query.
      </p>

      <button className="empty-state__btn" onClick={onReset}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="1 4 1 10 7 10"/>
          <path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
        </svg>
        Reset all filters
      </button>
    </div>
  );
}
