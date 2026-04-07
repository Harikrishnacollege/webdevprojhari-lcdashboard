import React, { memo, useState } from 'react';
import { formatAcceptance, getTagColor } from '../utils/helpers';
import './QuestionCard.css';

const QuestionCard = memo(function QuestionCard({
  question,
  isSolved,
  onToggleSolved,
}) {
  const [ripplePos, setRipplePos] = useState(null);

  const diff = question.difficulty.toLowerCase();

  const handleSolveToggle = (e) => {
    e.stopPropagation();
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    setRipplePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setTimeout(() => setRipplePos(null), 500);

    onToggleSolved(question.id);
  };

  return (
    <article
      className={`question-card question-card--${diff} ${isSolved ? 'question-card--solved' : ''} fade-in-up`}
    >
      {isSolved && <div className="question-card__solved-glow" />}

      <div className="question-card__header">
        <span className="question-card__id">#{question.id}</span>
        <div className="question-card__badges">
          {question.is_premium && (
            <span className="question-card__badge question-card__badge--premium" title="Premium">
              ★
            </span>
          )}
          {question.asked_by_faang && (
            <span className="question-card__badge question-card__badge--faang" title="Asked by FAANG">
              F
            </span>
          )}
          <span className={`question-card__diff question-card__diff--${diff}`}>
            {question.difficulty}
          </span>
        </div>
      </div>

      <a
        href={question.url}
        target="_blank"
        rel="noopener noreferrer"
        className="question-card__title-link"
        title={`Open ${question.title} on LeetCode`}
      >
        <h3 className="question-card__title">
          {question.title}
        </h3>
        <span className="question-card__external" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"/>
            <polyline points="7 7 17 7 17 17"/>
          </svg>
        </span>
      </a>

      {question.topics.length > 0 && (
        <div className="question-card__tags">
          {question.topics.slice(0, 4).map(tag => (
            <span key={tag} className={`question-card__tag ${getTagColor(tag)}`}>
              {tag}
            </span>
          ))}
          {question.topics.length > 4 && (
            <span className="question-card__tag question-card__tag--more">
              +{question.topics.length - 4}
            </span>
          )}
        </div>
      )}

      <div className="question-card__footer">
        <div className="question-card__meta">
          <span className="question-card__acceptance">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            {formatAcceptance(question.acceptance_rate)}
          </span>
          {question.companies.length > 0 && (
            <span className="question-card__company" title={question.companies.join(', ')}>
              {question.companies[0]}
              {question.companies.length > 1 && ` +${question.companies.length - 1}`}
            </span>
          )}
        </div>

        {/* Solve button */}
        <button
          className={`question-card__solve-btn ${isSolved ? 'question-card__solve-btn--solved' : ''}`}
          onClick={handleSolveToggle}
          aria-label={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
          title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
        >
          {ripplePos && (
            <span
              className="question-card__ripple"
              style={{ left: ripplePos.x, top: ripplePos.y }}
            />
          )}
          {isSolved ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
            </svg>
          )}
          <span>{isSolved ? 'Solved' : 'Mark done'}</span>
        </button>
      </div>
    </article>
  );
});

export default QuestionCard;
