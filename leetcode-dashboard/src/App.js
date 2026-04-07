import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import QuestionCard from './components/QuestionCard';
import QuestionTable from './components/QuestionTable';
import SkeletonLoader from './components/SkeletonLoader';
import EmptyState from './components/EmptyState';
import StatsBar from './components/StatsBar';
import AnalyticsPage from './components/AnalyticsPage';
import RoadmapPage from './components/RoadmapPage';
import ProfilePage from './components/ProfilePage';
import LoginPage from './components/LoginPage';
import OnboardingForm from './components/OnboardingForm';
import rawData from './data/questions.json';
import {
  getSolvedSet,
  toggleSolved,
  filterQuestions,
  sortQuestions,
} from './utils/helpers';
import './styles/App.css';

const ALL_TOPICS = Array.from(
  new Set(rawData.flatMap(q => q.topics))
).sort();

const ALL_COMPANIES = Array.from(
  new Set(rawData.flatMap(q => q.companies || []))
).sort();

const PAGE_SIZE = 48;

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('lc_user');
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        onboardingCompleted: parsed.onboardingCompleted !== false,
      };
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  const [questions] = useState(rawData);

  const [solvedSet, setSolvedSet] = useState(() => getSolvedSet());

  const [searchQuery, setSearchQuery] = useState('');

  const [filters, setFilters] = useState({
    difficulties: new Set(),
    tags: new Set(),
    companies: new Set(),
    status: 'all',
  });

  const [sortBy, setSortBy] = useState('id');

  const [viewMode, setViewMode] = useState('grid');

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [page, setPage] = useState(1);

  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    if (user) {
      localStorage.setItem('lc_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('lc_user');
    }
  }, [user]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, filters, sortBy]);

  const processedQuestions = useMemo(() => {
    const filtered = filterQuestions(questions, {
      search: searchQuery,
      difficulties: filters.difficulties,
      tags: filters.tags,
      companies: filters.companies,
      status: filters.status,
    }, solvedSet);
    return sortQuestions(filtered, sortBy);
  }, [questions, searchQuery, filters, sortBy, solvedSet]);

  const paginatedQuestions = useMemo(
    () => processedQuestions.slice(0, page * PAGE_SIZE),
    [processedQuestions, page]
  );

  const hasMore = paginatedQuestions.length < processedQuestions.length;
  const questionStats = useMemo(() => {
    const solved = questions.filter(q => solvedSet.has(q.id)).length;
    const total  = questions.length;
    const easy   = questions.filter(q => q.difficulty === 'Easy').length;
    const medium = questions.filter(q => q.difficulty === 'Medium').length;
    const hard   = questions.filter(q => q.difficulty === 'Hard').length;
    return {
      solved,
      total,
      easy,
      medium,
      hard,
      pct: total > 0 ? Math.round((solved / total) * 100) : 0,
    };
  }, [questions, solvedSet]);

  const handleToggleSolved = useCallback((id) => {
    setSolvedSet(prev => toggleSolved(id, prev));
  }, []);

  const handleFilterChange = useCallback((patch) => {
    setFilters(prev => ({ ...prev, ...patch }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters({
      difficulties: new Set(),
      tags: new Set(),
      companies: new Set(),
      status: 'all',
    });
    setSearchQuery('');
    setSortBy('id');
    setPage(1);
    setSolvedSet(new Set());
    try {
      localStorage.setItem('lc_solved', JSON.stringify([]));
    } catch {}
  }, []);

  const handleLoadMore = useCallback(() => {
    setPage(p => p + 1);
  }, []);

  const handleSignIn = useCallback((credentials) => {
    const username = credentials.username.trim();
    const email = credentials.email?.trim() || `${username.toLowerCase()}@leetcode.com`;
    const signedInUser = {
      username,
      fullName: credentials.fullName?.trim() || username,
      email,
      phoneNumber: '',
      gender: '',
      favoriteTopic: '',
      college: '',
      branch: '',
      targetCompany: '',
      joinDate: new Date().toLocaleDateString(),
      profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=0ea5e9&color=ffffff`,
      onboardingCompleted: true,
    };
    setUser(signedInUser);
    setCurrentPage('dashboard');
  }, []);

  const handleCreateAccount = useCallback((accountData) => {
    const username = accountData.username.trim();
    const newUser = {
      username,
      fullName: accountData.fullName.trim(),
      email: accountData.email.trim(),
      phoneNumber: '',
      gender: '',
      favoriteTopic: '',
      college: '',
      branch: '',
      targetCompany: '',
      joinDate: new Date().toLocaleDateString(),
      profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=0ea5e9&color=ffffff`,
      onboardingCompleted: false,
    };
    setUser(newUser);
  }, []);

  const handleOnboardingComplete = useCallback((details) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        ...details,
        onboardingCompleted: true,
      };
      localStorage.setItem('lc_user', JSON.stringify(updated));
      return updated;
    });
    setCurrentPage('profile');
  }, []);

  const handleRoadmapTopicSelect = useCallback((topics) => {
    setFilters({
      difficulties: new Set(),
      tags: new Set(topics),
      companies: new Set(),
      status: 'all',
    });
    setSearchQuery('');
    setSortBy('id');
    setPage(1);
    setCurrentPage('dashboard');
  }, []);

  /* ── Infinite scroll (optional supplement to button) ── */
  useEffect(() => {
    const onScroll = () => {
      if (!hasMore) return;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 600) {
        setPage(p => p + 1);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasMore]);

  if (!user) {
    return (
      <LoginPage
        onSignIn={handleSignIn}
        onCreateAccount={handleCreateAccount}
      />
    );
  }

  if (!user.onboardingCompleted) {
    return (
      <OnboardingForm
        user={user}
        topics={ALL_TOPICS}
        onComplete={handleOnboardingComplete}
      />
    );
  }

  return (
    <div className="app-shell">
      {/* ── Navbar ── */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onReset={handleResetFilters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        totalCount={questions.length}
        filteredCount={processedQuestions.length}
        solvedCount={questionStats.solved}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        user={user}
      />

      <div className="app-body">
        {currentPage === 'analytics' ? (
          <AnalyticsPage questions={questions} solvedSet={solvedSet} />
        ) : currentPage === 'roadmap' ? (
          <RoadmapPage
            questions={questions}
            solvedSet={solvedSet}
            onTopicSelect={handleRoadmapTopicSelect}
          />
        ) : currentPage === 'profile' ? (
          <ProfilePage
            user={user}
            questions={questions}
            solvedSet={solvedSet}
            onUpdateUser={setUser}
            onLogout={() => setUser(null)}
          />
        ) : (
          <>
            <Sidebar
              allTopics={ALL_TOPICS}
              allCompanies={ALL_COMPANIES}
              filters={filters}
              onFilterChange={handleFilterChange}
              sortBy={sortBy}
              onSortChange={setSortBy}
              questionStats={questionStats}
              isOpen={sidebarOpen}
              onToggle={() => setSidebarOpen(v => !v)}
            />

        <main className="main-content">
          {/* Stats bar */}
          <StatsBar
            questions={processedQuestions}
            solvedSet={solvedSet}
            onToggleSidebar={() => setSidebarOpen(v => !v)}
          />

          {/* Skeleton while "loading" */}
          {loading ? (
            <SkeletonLoader />
          ) : processedQuestions.length === 0 ? (
            <EmptyState onReset={handleResetFilters} />
          ) : viewMode === 'grid' ? (
            <>
              <div className="card-grid">
                {paginatedQuestions.map(q => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    isSolved={solvedSet.has(q.id)}
                    onToggleSolved={handleToggleSolved}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="load-more-wrap">
                  <span className="load-more-hint">
                    Showing {paginatedQuestions.length} of {processedQuestions.length}
                  </span>
                  <button className="load-more-btn" onClick={handleLoadMore}>
                    Load more
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <polyline points="19 12 12 19 5 12"/>
                    </svg>
                  </button>
                </div>
              )}

              {!hasMore && processedQuestions.length > 0 && (
                <div className="end-marker">
                  <span>— {processedQuestions.length} problems —</span>
                </div>
              )}
            </>
          ) : (
            <>
              <QuestionTable
                questions={paginatedQuestions}
                solvedSet={solvedSet}
                onToggleSolved={handleToggleSolved}
              />
              {hasMore && (
                <div className="load-more-wrap">
                  <span className="load-more-hint">
                    Showing {paginatedQuestions.length} of {processedQuestions.length}
                  </span>
                  <button className="load-more-btn" onClick={handleLoadMore}>
                    Load more
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <polyline points="19 12 12 19 5 12"/>
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}

          <footer className="main-footer">
            <p className="main-footer__title">LC Dashboard</p>
            <p className="main-footer__text">Track progress daily and stay interview-ready.</p>
            <p className="main-footer__copy">© {new Date().getFullYear()} • Built for focused prep</p>
          </footer>
            </main>
          </>
        )}
      </div>
    </div>
  );
}
