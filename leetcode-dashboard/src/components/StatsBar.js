import React, { useMemo } from 'react';
import './StatsBar.css';

export default function StatsBar({ questions, solvedSet, onToggleSidebar }) {
  const stats = useMemo(() => {
    const easy   = questions.filter(q => q.difficulty === 'Easy').length;
    const medium = questions.filter(q => q.difficulty === 'Medium').length;
    const hard   = questions.filter(q => q.difficulty === 'Hard').length;
    return { easy, medium, hard, total: questions.length };
  }, [questions]);

  return (
    <div className="stats-bar">
      <button className="stats-bar__filter-btn" onClick={onToggleSidebar} aria-label="Toggle filters">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="7" y1="12" x2="17" y2="12"/>
          <line x1="11" y1="18" x2="13" y2="18"/>
        </svg>
        Filters
      </button>

      <div className="stats-bar__counts">
        <span className="stats-bar__total">{stats.total} problems</span>
        <span className="stats-bar__divider">·</span>
        <span className="stats-bar__count stats-bar__count--easy">{stats.easy} Easy</span>
        <span className="stats-bar__divider">·</span>
        <span className="stats-bar__count stats-bar__count--medium">{stats.medium} Medium</span>
        <span className="stats-bar__divider">·</span>
        <span className="stats-bar__count stats-bar__count--hard">{stats.hard} Hard</span>
      </div>

      {stats.total > 0 && (
        <div className="stats-bar__dist" title="Difficulty distribution">
          <div
            className="stats-bar__dist-seg stats-bar__dist-seg--easy"
            style={{ flex: stats.easy }}
            title={`${stats.easy} Easy`}
          />
          <div
            className="stats-bar__dist-seg stats-bar__dist-seg--medium"
            style={{ flex: stats.medium }}
            title={`${stats.medium} Medium`}
          />
          <div
            className="stats-bar__dist-seg stats-bar__dist-seg--hard"
            style={{ flex: stats.hard }}
            title={`${stats.hard} Hard`}
          />
        </div>
      )}
    </div>
  );
}
