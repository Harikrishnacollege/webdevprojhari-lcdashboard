import React from 'react';
import './SkeletonLoader.css';

export default function SkeletonLoader() {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="skeleton-card__header">
            <div className="skeleton skeleton-card__id" />
            <div className="skeleton skeleton-card__badge" />
          </div>
          <div className="skeleton skeleton-card__title" />
          <div className="skeleton skeleton-card__title skeleton-card__title--short" />
          <div className="skeleton-card__tags">
            <div className="skeleton skeleton-card__tag" />
            <div className="skeleton skeleton-card__tag skeleton-card__tag--wide" />
          </div>
          <div className="skeleton-card__footer">
            <div className="skeleton skeleton-card__meta" />
            <div className="skeleton skeleton-card__btn" />
          </div>
        </div>
      ))}
    </div>
  );
}
