import React, { useState, useCallback, useEffect, useRef } from 'react';
import { debounce } from '../utils/helpers';
import './Navbar.css';

export default function Navbar({
  searchQuery,
  onSearchChange,
  onReset,
  viewMode,
  onViewModeChange,
  totalCount,
  filteredCount,
  solvedCount,
  currentPage,
  onPageChange,
  user,
}) {
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef(null);

  const debouncedChange = useCallback(
    debounce((val) => onSearchChange(val), 200),
    [] // eslint-disable-line
  );

  const handleInput = (e) => {
    setLocalSearch(e.target.value);
    debouncedChange(e.target.value);
  };

  const clearSearch = () => {
    setLocalSearch('');
    onSearchChange('');
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') inputRef.current?.blur();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__logo">
        <span className="navbar__logo-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <line x1="6" y1="9" x2="18" y2="9" />
            <line x1="8" y1="12" x2="8" y2="12" />
            <line x1="12" y1="12" x2="12" y2="12" />
            <line x1="16" y1="12" x2="16" y2="12" />
            <line x1="8" y1="15" x2="16" y2="15" />
          </svg>
        </span>
        <span className="navbar__logo-text">
          <span className="navbar__logo-lc">LC</span>
          <span className="navbar__logo-dash">Dashboard</span>
        </span>
      </div>

      <div className="navbar__search-wrap">
        <div className="navbar__search">
          <span className="navbar__search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <input
            ref={inputRef}
            type="text"
            className="navbar__search-input"
            placeholder="Search problems, topics…"
            value={localSearch}
            onChange={handleInput}
            aria-label="Search questions"
          />
          {localSearch && (
            <button className="navbar__search-clear" onClick={clearSearch} aria-label="Clear search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
          <kbd className="navbar__search-kbd">/</kbd>
        </div>
      </div>

      <div className="navbar__right">
        <div className="navbar__nav-buttons">
          <button
            className={`navbar__nav-btn ${currentPage === 'dashboard' ? 'navbar__nav-btn--active' : ''}`}
            onClick={() => onPageChange('dashboard')}
            title="Dashboard"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <line x1="6" y1="9" x2="18" y2="9" />
              <line x1="8" y1="12" x2="8" y2="12" />
              <line x1="12" y1="12" x2="12" y2="12" />
              <line x1="16" y1="12" x2="16" y2="12" />
              <line x1="8" y1="15" x2="16" y2="15" />
            </svg>
            <span>Dashboard</span>
          </button>
          <button
            className={`navbar__nav-btn ${currentPage === 'analytics' ? 'navbar__nav-btn--active' : ''}`}
            onClick={() => onPageChange('analytics')}
            title="Analytics"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="2" x2="12" y2="22"/>
              <path d="M17 5h-5v5h5V5z"/>
              <path d="M7 12h5v8H7z"/>
            </svg>
            <span>Analytics</span>
          </button>
          <button
            className={`navbar__nav-btn ${currentPage === 'roadmap' ? 'navbar__nav-btn--active' : ''}`}
            onClick={() => onPageChange('roadmap')}
            title="Roadmap"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5" cy="6" r="1.5"/>
              <circle cx="12" cy="12" r="1.5"/>
              <circle cx="19" cy="18" r="1.5"/>
              <path d="M6.3 7.3l4.4 3.4"/>
              <path d="M13.3 13.3l4.4 3.4"/>
            </svg>
            <span>Roadmap</span>
          </button>
        </div>

        <div className="navbar__stats">
          <div className="navbar__stat">
            <span className="navbar__stat-num">{filteredCount}</span>
            <span className="navbar__stat-label">shown</span>
          </div>
          <div className="navbar__stat-divider" />
          <div className="navbar__stat">
            <span className="navbar__stat-num navbar__stat-num--accent">{solvedCount}</span>
            <span className="navbar__stat-label">solved</span>
          </div>
          <div className="navbar__stat-divider" />
          <div className="navbar__stat">
            <span className="navbar__stat-num">{pct}%</span>
            <span className="navbar__stat-label">done</span>
          </div>
        </div>

        <div className="navbar__view-toggle" role="group" aria-label="View mode">
          <button
            className={`navbar__view-btn ${viewMode === 'grid' ? 'navbar__view-btn--active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            title="Card view"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </button>
          <button
            className={`navbar__view-btn ${viewMode === 'table' ? 'navbar__view-btn--active' : ''}`}
            onClick={() => onViewModeChange('table')}
            aria-label="Table view"
            title="Table view"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>

        <button
          className="navbar__reset-btn"
          onClick={onReset}
          title="Reset filters and search"
        >
          Reset
        </button>

        {user && (
          <button
            className={`navbar__profile-btn ${currentPage === 'profile' ? 'navbar__profile-btn--active' : ''}`}
            onClick={() => onPageChange('profile')}
            title={user.username}
          >
            <img
              src={user.profilePicture}
              alt={user.username}
              className="navbar__profile-avatar"
            />
          </button>
        )}
      </div>
    </nav>
  );
}
