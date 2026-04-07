import React, { memo } from 'react';
import { formatAcceptance, getTagColor } from '../utils/helpers';
import './QuestionTable.css';

const QuestionTable = memo(function QuestionTable({ questions, solvedSet, onToggleSolved }) {
  return (
    <div className="question-table-wrap fade-in-up">
      <table className="question-table">
        <thead>
          <tr>
            <th className="qt-col-status">Status</th>
            <th className="qt-col-id">#</th>
            <th className="qt-col-title">Title</th>
            <th className="qt-col-diff">Difficulty</th>
            <th className="qt-col-acc">Acceptance</th>
            <th className="qt-col-tags">Topics</th>
            <th className="qt-col-badges"></th>
          </tr>
        </thead>
        <tbody>
          {questions.map((q, idx) => (
            <QuestionRow
              key={q.id}
              question={q}
              isSolved={solvedSet.has(q.id)}
              onToggleSolved={onToggleSolved}
              index={idx}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
});

const QuestionRow = memo(function QuestionRow({ question, isSolved, onToggleSolved, index }) {
  const diff = question.difficulty.toLowerCase();

  return (
    <tr
      className={`qt-row qt-row--${diff} ${isSolved ? 'qt-row--solved' : ''}`}
      style={{ animationDelay: `${Math.min(index * 0.015, 0.3)}s` }}
    >
      <td className="qt-col-status">
        <button
          className={`qt-solve-btn ${isSolved ? 'qt-solve-btn--solved' : ''}`}
          onClick={() => onToggleSolved(question.id)}
          aria-label={isSolved ? 'Mark unsolved' : 'Mark solved'}
          title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
        >
          {isSolved ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
            </svg>
          )}
        </button>
      </td>

      <td className="qt-col-id">
        <span className="qt-id">{question.id}</span>
      </td>

      <td className="qt-col-title">
        <a
          href={question.url}
          target="_blank"
          rel="noopener noreferrer"
          className="qt-title-link"
        >
          <span className="qt-title">{question.title}</span>
          <svg className="qt-ext-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="7" y1="17" x2="17" y2="7"/>
            <polyline points="7 7 17 7 17 17"/>
          </svg>
        </a>
      </td>

      <td className="qt-col-diff">
        <span className={`qt-diff qt-diff--${diff}`}>
          <span className="qt-diff-dot" />
          {question.difficulty}
        </span>
      </td>

      <td className="qt-col-acc">
        <div className="qt-acc-wrap">
          <span className="qt-acc-val">{formatAcceptance(question.acceptance_rate)}</span>
          <div className="qt-acc-bar-wrap">
            <div
              className={`qt-acc-bar qt-acc-bar--${diff}`}
              style={{ width: `${Math.min(question.acceptance_rate, 100)}%` }}
            />
          </div>
        </div>
      </td>

      {/* Tags */}
      <td className="qt-col-tags">
        <div className="qt-tags">
          {question.topics.slice(0, 3).map(tag => (
            <span key={tag} className={`qt-tag ${getTagColor(tag)}`}>{tag}</span>
          ))}
          {question.topics.length > 3 && (
            <span className="qt-tag qt-tag--more">+{question.topics.length - 3}</span>
          )}
        </div>
      </td>

      {/* Badges */}
      <td className="qt-col-badges">
        <div className="qt-badges">
          {question.asked_by_faang && (
            <span className="qt-badge qt-badge--faang" title="Asked by FAANG">F</span>
          )}
          {question.is_premium && (
            <span className="qt-badge qt-badge--premium" title="Premium">★</span>
          )}
        </div>
      </td>
    </tr>
  );
});

export default QuestionTable;
