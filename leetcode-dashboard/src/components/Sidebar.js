import React, { useState, useMemo } from 'react';
import { getTagColor } from '../utils/helpers';
import './Sidebar.css';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const SORT_OPTIONS = [
  { value: 'id',              label: '# ID Order' },
  { value: 'difficulty-asc',  label: 'Easy → Hard' },
  { value: 'difficulty-desc', label: 'Hard → Easy' },
  { value: 'acceptance-desc', label: 'Acceptance ↓' },
  { value: 'acceptance-asc',  label: 'Acceptance ↑' },
  { value: 'alpha',           label: 'A → Z' },
];

export default function Sidebar({
  allTopics,
  allCompanies,
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  questionStats,
  isOpen,
  onToggle,
}) {
  const [topicSearch, setTopicSearch] = useState('');
  const [companySearch, setCompanySearch] = useState('');
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [showAllCompanies, setShowAllCompanies] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = topicSearch.toLowerCase();
    return allTopics.filter(t => t.toLowerCase().includes(q));
  }, [allTopics, topicSearch]);

  const filteredCompanies = useMemo(() => {
    const q = companySearch.toLowerCase();
    return allCompanies.filter(c => c.toLowerCase().includes(q));
  }, [allCompanies, companySearch]);

  const visibleTopics = showAllTopics ? filteredTopics : filteredTopics.slice(0, 18);
  const visibleCompanies = showAllCompanies ? filteredCompanies : filteredCompanies.slice(0, 16);

  const toggleDifficulty = (diff) => {
    const next = new Set(filters.difficulties);
    if (next.has(diff)) next.delete(diff);
    else next.add(diff);
    onFilterChange({ difficulties: next });
  };

  const toggleTag = (tag) => {
    const next = new Set(filters.tags);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    onFilterChange({ tags: next });
  };

  const toggleCompany = (company) => {
    const next = new Set(filters.companies);
    if (next.has(company)) next.delete(company);
    else next.add(company);
    onFilterChange({ companies: next });
  };

  const clearAll = () => {
    onFilterChange({
      difficulties: new Set(),
      tags: new Set(),
      companies: new Set(),
      status: 'all',
    });
    onSortChange('id');
    setTopicSearch('');
    setCompanySearch('');
  };

  const hasFilters =
    filters.difficulties.size > 0 ||
    filters.tags.size > 0 ||
    filters.companies.size > 0 ||
    filters.status !== 'all' ||
    sortBy !== 'id';

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onToggle} />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__inner">
          <div className="sidebar__header">
            <span className="sidebar__header-title">Filters</span>
            {hasFilters && (
              <button className="sidebar__clear-btn" onClick={clearAll}>
                Reset all
              </button>
            )}
          </div>

          <div className="sidebar__progress">
            <div className="sidebar__progress-bar-wrap">
              <div
                className="sidebar__progress-bar"
                style={{ width: `${questionStats.pct}%` }}
              />
            </div>
            <div className="sidebar__progress-labels">
              <span>{questionStats.solved} / {questionStats.total} solved</span>
              <span className="sidebar__progress-pct">{questionStats.pct}%</span>
            </div>
            <div className="sidebar__progress-chips">
              <span className="sidebar__diff-chip sidebar__diff-chip--easy">
                {questionStats.easy} Easy
              </span>
              <span className="sidebar__diff-chip sidebar__diff-chip--medium">
                {questionStats.medium} Med
              </span>
              <span className="sidebar__diff-chip sidebar__diff-chip--hard">
                {questionStats.hard} Hard
              </span>
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Sort by</div>
            <div className="sidebar__sort-grid">
              {SORT_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  className={`sidebar__sort-btn ${sortBy === opt.value ? 'sidebar__sort-btn--active' : ''}`}
                  onClick={() => onSortChange(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Difficulty</div>
            <div className="sidebar__diff-filter">
              {DIFFICULTIES.map(diff => (
                <button
                  key={diff}
                  className={`sidebar__diff-btn sidebar__diff-btn--${diff.toLowerCase()} ${
                    filters.difficulties.has(diff) ? 'sidebar__diff-btn--active' : ''
                  }`}
                  onClick={() => toggleDifficulty(diff)}
                >
                  <span className="sidebar__diff-dot" />
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="sidebar__section">
            <div className="sidebar__section-label">Status</div>
            <div className="sidebar__status-tabs">
              {['all', 'unsolved', 'solved'].map(s => (
                <button
                  key={s}
                  className={`sidebar__status-btn ${filters.status === s ? 'sidebar__status-btn--active' : ''}`}
                  onClick={() => onFilterChange({ status: s })}
                >
                  {s === 'all' ? 'All' : s === 'solved' ? '✓ Solved' : '○ Todo'}
                </button>
              ))}
            </div>
          </div>

          {/* Companies */}
          <div className="sidebar__section sidebar__section--companies">
            <div className="sidebar__section-label">
              Company
              {filters.companies.size > 0 && (
                <button
                  className="sidebar__mini-clear"
                  onClick={() => onFilterChange({ companies: new Set() })}
                >
                  clear {filters.companies.size}
                </button>
              )}
            </div>

            <input
              type="text"
              className="sidebar__topic-search"
              placeholder="Find company..."
              value={companySearch}
              onChange={e => setCompanySearch(e.target.value)}
            />

            <div className="sidebar__topics sidebar__topics--companies">
              {visibleCompanies.map(company => (
                <button
                  key={company}
                  className={`sidebar__tag ${getTagColor(company)} ${
                    filters.companies.has(company) ? 'sidebar__tag--active' : ''
                  }`}
                  onClick={() => toggleCompany(company)}
                >
                  {company}
                </button>
              ))}
            </div>

            {filteredCompanies.length > 16 && (
              <button
                className="sidebar__show-more"
                onClick={() => setShowAllCompanies(v => !v)}
              >
                {showAllCompanies
                  ? '↑ Show less'
                  : `+ ${filteredCompanies.length - 16} more companies`}
              </button>
            )}
          </div>

          {/* Topics */}
          <div className="sidebar__section sidebar__section--topics">
            <div className="sidebar__section-label">
              Topics
              {filters.tags.size > 0 && (
                <button
                  className="sidebar__mini-clear"
                  onClick={() => onFilterChange({ tags: new Set() })}
                >
                  clear {filters.tags.size}
                </button>
              )}
            </div>

            <input
              type="text"
              className="sidebar__topic-search"
              placeholder="Find topic…"
              value={topicSearch}
              onChange={e => setTopicSearch(e.target.value)}
            />

            <div className="sidebar__topics">
              {visibleTopics.map(tag => (
                <button
                  key={tag}
                  className={`sidebar__tag ${getTagColor(tag)} ${
                    filters.tags.has(tag) ? 'sidebar__tag--active' : ''
                  }`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {filteredTopics.length > 18 && (
              <button
                className="sidebar__show-more"
                onClick={() => setShowAllTopics(v => !v)}
              >
                {showAllTopics
                  ? '↑ Show less'
                  : `+ ${filteredTopics.length - 18} more topics`}
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
