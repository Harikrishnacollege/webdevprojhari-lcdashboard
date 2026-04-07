import React, { useState } from 'react';
import './LoginPage.css';

export default function LoginPage({ onSignIn, onCreateAccount }) {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const validate = () => {
    if (!form.username.trim()) return 'Username is required';
    if (form.password.length < 6) return 'Password must be at least 6 characters';

    if (mode === 'signup') {
      if (!form.fullName.trim()) return 'Name is required';
      if (!form.email.trim()) return 'Email is required';
      if (!form.email.includes('@')) return 'Enter a valid email';
    }

    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }

    setError('');

    if (mode === 'signin') {
      onSignIn({
        username: form.username,
        email: form.email,
      });
    } else {
      onCreateAccount({
        fullName: form.fullName,
        username: form.username,
        email: form.email,
      });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card fade-in-up">
        <h1>LC Dashboard</h1>
        <p>{mode === 'signin' ? 'Sign in to continue' : 'Create your account'}</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="auth-group">
              <label htmlFor="fullName">Name</label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                placeholder="Enter your name"
              />
            </div>
          )}

          <div className="auth-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              value={form.username}
              onChange={(e) => update('username', e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="auth-group">
            <label htmlFor="email">Email {mode === 'signin' ? '(optional)' : ''}</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="Enter email"
            />
          </div>

          <div className="auth-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-submit">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button
          className="auth-switch"
          type="button"
          onClick={() => {
            setMode(mode === 'signin' ? 'signup' : 'signin');
            setError('');
          }}
        >
          {mode === 'signin'
            ? "New here? Create account"
            : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
}
