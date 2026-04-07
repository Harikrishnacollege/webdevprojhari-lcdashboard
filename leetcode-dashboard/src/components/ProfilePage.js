import React, { useState, useMemo, useEffect } from 'react';
import './ProfilePage.css';

export default function ProfilePage({ user, questions, solvedSet, onUpdateUser, onLogout }) {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user.fullName || user.username || '',
    username: user.username,
    email: user.email,
    phoneNumber: user.phoneNumber || '',
    gender: user.gender || '',
    favoriteTopic: user.favoriteTopic || user.favoriteTopics?.[0] || '',
    college: user.college || '',
    branch: user.branch || '',
    targetCompany: user.targetCompany || '',
  });

  useEffect(() => {
    setFormData({
      fullName: user.fullName || user.username || '',
      username: user.username || '',
      email: user.email || '',
      phoneNumber: user.phoneNumber || '',
      gender: user.gender || '',
      favoriteTopic: user.favoriteTopic || user.favoriteTopics?.[0] || '',
      college: user.college || '',
      branch: user.branch || '',
      targetCompany: user.targetCompany || '',
    });
  }, [user]);

  const stats = useMemo(() => {
    const total = questions.length;
    const solved = solvedSet.size;
    const easy = questions.filter(q => q.difficulty === 'Easy').length;
    const medium = questions.filter(q => q.difficulty === 'Medium').length;
    const hard = questions.filter(q => q.difficulty === 'Hard').length;
    const easySolved = questions.filter(q => q.difficulty === 'Easy' && solvedSet.has(q.id)).length;
    const mediumSolved = questions.filter(q => q.difficulty === 'Medium' && solvedSet.has(q.id)).length;
    const hardSolved = questions.filter(q => q.difficulty === 'Hard' && solvedSet.has(q.id)).length;

    return {
      total,
      solved,
      percentage: total > 0 ? Math.round((solved / total) * 100) : 0,
      easy,
      medium,
      hard,
      easySolved,
      mediumSolved,
      hardSolved,
    };
  }, [questions, solvedSet]);

  const handleSave = () => {
    const safeUsername = (formData.username || formData.fullName || 'Guest').trim();
    const updatedUser = {
      ...user,
      fullName: formData.fullName.trim(),
      username: safeUsername,
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      gender: formData.gender,
      favoriteTopic: formData.favoriteTopic,
      college: formData.college.trim(),
      branch: formData.branch.trim(),
      targetCompany: formData.targetCompany.trim(),
      profilePicture: `https://ui-avatars.com/api/?name=${encodeURIComponent(safeUsername)}&background=0ea5e9&color=ffffff`,
    };
    localStorage.setItem('lc_user', JSON.stringify(updatedUser));
    onUpdateUser(updatedUser);
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('lc_user');
    onLogout();
  };

  const displayName = user.fullName || user.username || 'Guest';

  return (
    <div className="profile-page fade-in-up">
      <section className="profile-hero">
        <div className="profile-hero-glow" />
        <div className="profile-avatar-wrap">
          <img src={user.profilePicture} alt={displayName} className="profile-avatar" />
          <div className="profile-avatar-badge" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 13-3-3 1.4-1.4 1.6 1.6 4.6-4.6L17 9l-6 6z" />
            </svg>
          </div>
        </div>

        <div className="profile-hero-info">
          <p className="profile-eyebrow">PROFILE</p>
          <h1 className="profile-username">{displayName}</h1>
          <p className="profile-email">{user.email}</p>
          <p className="profile-join-date">@{user.username || 'guest'} • Member since {user.joinDate}</p>
          <div className="profile-pill-row">
            <span className="profile-pill">{user.gender || 'Gender not set'}</span>
            <span className="profile-pill">{user.branch || 'Branch not set'}</span>
            <span className="profile-pill">{user.targetCompany || 'Target not set'}</span>
          </div>
        </div>

        <div className="profile-header-actions">
          {!editMode ? (
            <>
              <button
                className="profile-btn profile-btn--primary"
                onClick={() => setEditMode(true)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Edit Profile
              </button>
              <button
                className="profile-btn profile-btn--secondary"
                onClick={handleLogout}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2z"/>
                  <polyline points="16 11 12 7 8 11"/>
                  <line x1="12" y1="7" x2="12" y2="17"/>
                </svg>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="profile-btn profile-btn--primary"
                onClick={handleSave}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Save Changes
              </button>
              <button
                className="profile-btn profile-btn--secondary"
                onClick={() => setEditMode(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Cancel
              </button>
            </>
          )}
        </div>
      </section>

      <section className="profile-kpi-grid">
        <article className="profile-kpi-card">
          <p>Total Solved</p>
          <h3>{stats.solved}</h3>
          <span>out of {stats.total}</span>
        </article>
        <article className="profile-kpi-card">
          <p>Completion</p>
          <h3>{stats.percentage}%</h3>
          <div className="profile-progress-bar">
            <div className="profile-progress-fill" style={{ width: `${stats.percentage}%` }} />
          </div>
        </article>
        <article className="profile-kpi-card">
          <p>Easy / Medium / Hard</p>
          <h3>{stats.easySolved}/{stats.mediumSolved}/{stats.hardSolved}</h3>
          <span>{stats.easy}/{stats.medium}/{stats.hard}</span>
        </article>
      </section>

      <section className="profile-info-section">
        <h2 className="profile-section-title">Personal Snapshot</h2>
        <div className="profile-info-grid">
          <div className="profile-info-item">
            <span className="profile-info-label">Name</span>
            <span className="profile-info-value">{user.fullName || user.username || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Email</span>
            <span className="profile-info-value">{user.email || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Phone Number</span>
            <span className="profile-info-value">{user.phoneNumber || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Gender</span>
            <span className="profile-info-value">{user.gender || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Favorite Topic</span>
            <span className="profile-info-value">{user.favoriteTopic || user.favoriteTopics?.[0] || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">College</span>
            <span className="profile-info-value">{user.college || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Branch</span>
            <span className="profile-info-value">{user.branch || 'Not set'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Target Company</span>
            <span className="profile-info-value">{user.targetCompany || 'Not set'}</span>
          </div>
        </div>
      </section>

      {/* Edit Form */}
      {editMode && (
        <section className="profile-edit-section">
          <h2 className="profile-section-title">Edit Profile</h2>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label htmlFor="fullName" className="profile-label">Name</label>
              <input
                id="fullName"
                type="text"
                className="profile-input"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>
            <div className="profile-form-group">
              <label htmlFor="username" className="profile-label">Username (for avatar)</label>
              <input
                id="username"
                type="text"
                className="profile-input"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Enter username"
              />
            </div>
          </div>
          <div className="profile-form-group">
            <label htmlFor="email" className="profile-label">Email</label>
            <input
              id="email"
              type="email"
              className="profile-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email"
            />
          </div>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label htmlFor="phoneNumber" className="profile-label">
                Phone Number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                className="profile-input"
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </div>
            <div className="profile-form-group">
              <label htmlFor="gender" className="profile-label">
                Gender
              </label>
              <select
                id="gender"
                className="profile-input"
                value={formData.gender}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label htmlFor="favoriteTopic" className="profile-label">
                Favorite Topic
              </label>
              <input
                id="favoriteTopic"
                type="text"
                className="profile-input"
                value={formData.favoriteTopic}
                onChange={(e) =>
                  setFormData({ ...formData, favoriteTopic: e.target.value })
                }
                placeholder="e.g. Dynamic Programming"
              />
            </div>
            <div className="profile-form-group">
              <label htmlFor="targetCompany" className="profile-label">
                Target Company
              </label>
              <input
                id="targetCompany"
                type="text"
                className="profile-input"
                value={formData.targetCompany}
                onChange={(e) =>
                  setFormData({ ...formData, targetCompany: e.target.value })
                }
                placeholder="e.g. Google"
              />
            </div>
          </div>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label htmlFor="college" className="profile-label">
                College
              </label>
              <input
                id="college"
                type="text"
                className="profile-input"
                value={formData.college}
                onChange={(e) =>
                  setFormData({ ...formData, college: e.target.value })
                }
                placeholder="Enter college name"
              />
            </div>
            <div className="profile-form-group">
              <label htmlFor="branch" className="profile-label">
                Branch
              </label>
              <input
                id="branch"
                type="text"
                className="profile-input"
                value={formData.branch}
                onChange={(e) =>
                  setFormData({ ...formData, branch: e.target.value })
                }
                placeholder="e.g. CSE"
              />
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="profile-stats-section">
        <h2 className="profile-section-title">Your Progress</h2>

        {/* Overall Stats */}
        <div className="profile-stats-grid">
          <div className="profile-stat-card">
            <div className="profile-stat-label">Total Solved</div>
            <div className="profile-stat-value">{stats.solved}</div>
            <div className="profile-stat-total">out of {stats.total}</div>
          </div>

          <div className="profile-stat-card">
            <div className="profile-stat-label">Completion Rate</div>
            <div className="profile-stat-value">{stats.percentage}%</div>
            <div className="profile-progress-bar">
              <div
                className="profile-progress-fill"
                style={{
                  width: `${stats.percentage}%`,
                  backgroundColor:
                    stats.percentage >= 80
                      ? 'var(--accent-success)'
                      : stats.percentage >= 50
                      ? 'var(--accent-info)'
                      : 'var(--accent-warning)',
                }}
              />
            </div>
          </div>

          <div className="profile-stat-card">
            <div className="profile-stat-label">Difficulty Level</div>
            <div className="profile-difficulty-bars">
              <div className="profile-diff-item">
                <span className="profile-diff-label">Easy</span>
                <span className="profile-diff-count">
                  {stats.easySolved}/{stats.easy}
                </span>
              </div>
              <div className="profile-diff-item">
                <span className="profile-diff-label">Medium</span>
                <span className="profile-diff-count">
                  {stats.mediumSolved}/{stats.medium}
                </span>
              </div>
              <div className="profile-diff-item">
                <span className="profile-diff-label">Hard</span>
                <span className="profile-diff-count">
                  {stats.hardSolved}/{stats.hard}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Difficulty Distribution */}
        <div className="profile-distribution">
          <h3 className="profile-distribution-title">Difficulty Distribution</h3>
          <div className="profile-dist-bar">
            <div
              className="profile-dist-segment profile-dist-segment--easy"
              style={{ flex: stats.easy }}
              title={`${stats.easy} Easy`}
            />
            <div
              className="profile-dist-segment profile-dist-segment--medium"
              style={{ flex: stats.medium }}
              title={`${stats.medium} Medium`}
            />
            <div
              className="profile-dist-segment profile-dist-segment--hard"
              style={{ flex: stats.hard }}
              title={`${stats.hard} Hard`}
            />
          </div>
          <div className="profile-dist-labels">
            <div className="profile-dist-label">
              <span className="profile-dist-dot profile-dist-dot--easy" />
              <span>{stats.easy} Easy</span>
            </div>
            <div className="profile-dist-label">
              <span className="profile-dist-dot profile-dist-dot--medium" />
              <span>{stats.medium} Medium</span>
            </div>
            <div className="profile-dist-label">
              <span className="profile-dist-dot profile-dist-dot--hard" />
              <span>{stats.hard} Hard</span>
            </div>
          </div>
        </div>
      </section>

      <section className="profile-preferences-section">
        <h2 className="profile-section-title">Quick Actions</h2>
        <div className="profile-preference-item">
          <div className="profile-preference-info">
            <h3 className="profile-preference-title">Data Export</h3>
            <p className="profile-preference-desc">
              Download your progress data as JSON
            </p>
          </div>
          <button className="profile-btn profile-btn--secondary profile-btn--sm">
            Export Data
          </button>
        </div>

        <div className="profile-preference-item">
          <div className="profile-preference-info">
            <h3 className="profile-preference-title">Reset Progress</h3>
            <p className="profile-preference-desc">
              Clear all solved questions (cannot be undone)
            </p>
          </div>
          <button className="profile-btn profile-btn--danger profile-btn--sm">
            Reset All
          </button>
        </div>
      </section>
    </div>
  );
}
