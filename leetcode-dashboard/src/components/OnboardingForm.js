import React, { useState } from 'react';
import './OnboardingForm.css';

export default function OnboardingForm({ user, topics, onComplete }) {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    gender: '',
    favoriteTopic: topics[0] || '',
    college: '',
    branch: '',
    targetCompany: '',
  });

  const [error, setError] = useState('');

  const update = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.favoriteTopic) return setError('Select your favorite topic');
    if (!formData.college.trim()) return setError('College is required');
    if (!formData.branch.trim()) return setError('Branch is required');
    if (!formData.targetCompany.trim()) return setError('Target company is required');

    setError('');
    onComplete(formData);
  };

  return (
    <div className="onboard-page">
      <div className="onboard-card fade-in-up">
        <h1>Welcome, {user.fullName || user.username}</h1>
        <p>Complete your profile once to continue</p>

        <form className="onboard-form" onSubmit={handleSubmit}>
          <div className="onboard-grid">
            <div className="onboard-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => update('phoneNumber', e.target.value)}
                placeholder="Optional"
              />
            </div>

            <div className="onboard-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) => update('gender', e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="onboard-group">
            <label htmlFor="favoriteTopic">Favorite Topic</label>
            <select
              id="favoriteTopic"
              value={formData.favoriteTopic}
              onChange={(e) => update('favoriteTopic', e.target.value)}
            >
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>

          <div className="onboard-group">
            <label htmlFor="college">College</label>
            <input
              id="college"
              value={formData.college}
              onChange={(e) => update('college', e.target.value)}
              placeholder="Enter college name"
            />
          </div>

          <div className="onboard-grid">
            <div className="onboard-group">
              <label htmlFor="branch">Branch</label>
              <input
                id="branch"
                value={formData.branch}
                onChange={(e) => update('branch', e.target.value)}
                placeholder="e.g. CSE"
              />
            </div>

            <div className="onboard-group">
              <label htmlFor="company">Target Company</label>
              <input
                id="company"
                value={formData.targetCompany}
                onChange={(e) => update('targetCompany', e.target.value)}
                placeholder="e.g. Google"
              />
            </div>
          </div>

          {error && <div className="onboard-error">{error}</div>}

          <button type="submit" className="onboard-submit">
            Save and Go to Profile
          </button>
        </form>
      </div>
    </div>
  );
}
