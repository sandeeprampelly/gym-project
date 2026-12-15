import React, { useEffect, useState } from 'react';
import { loginAccount, registerAccount, setStoredToken } from '../api';

const MembershipSignup = ({ initialTab = 'register', onClose, onAuthSuccess }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleRegister = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const password = String(formData.get('password') || '');
    const confirmPassword = String(formData.get('confirmPassword') || '');

    if (password !== confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await registerAccount({
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim().toLowerCase(),
        password,
        programInterest: String(formData.get('programInterest') || 'Strength Training'),
        goal: String(formData.get('goal') || 'muscle'),
        experience: String(formData.get('experience') || 'beginner'),
      });

      setStoredToken(result.token);
      form.reset();
      setStatus({
        type: 'success',
        message: `Welcome to IronFit Elite, ${result.user.name}! Your account is ready.`,
      });
      onAuthSuccess?.(result.user);
      setTimeout(() => onClose(), 700);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to register your account.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await loginAccount({
        email: String(formData.get('email') || '').trim().toLowerCase(),
        password: String(formData.get('password') || ''),
      });

      setStoredToken(result.token);
      setStatus({ type: 'success', message: `Welcome back, ${result.user.name}!` });
      onAuthSuccess?.(result.user);
      setTimeout(() => onClose(), 700);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to log in. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="membership-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="membership-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="membership-title"
      >
        <button className="membership-close" type="button" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <div className="membership-tabs" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'register'}
            className={activeTab === 'register' ? 'active' : ''}
            onClick={() => {
              setStatus(null);
              setActiveTab('register');
            }}
          >
            Register
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'login'}
            className={activeTab === 'login' ? 'active' : ''}
            onClick={() => {
              setStatus(null);
              setActiveTab('login');
            }}
          >
            Login
          </button>
        </div>

        {activeTab === 'register' ? (
          <>
            <h2 id="membership-title">Create Member Account</h2>
            <p>Register to save your body-building plan and step-by-step progress.</p>
            <form onSubmit={handleRegister}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                maxLength={100}
                autoComplete="name"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                maxLength={254}
                autoComplete="email"
                required
              />
              <div className="membership-row">
                <input
                  type="password"
                  name="password"
                  placeholder="Password (min 6)"
                  minLength={6}
                  autoComplete="new-password"
                  required
                />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  minLength={6}
                  autoComplete="new-password"
                  required
                />
              </div>
              <div className="membership-row">
                <select name="goal" defaultValue="muscle" required>
                  <option value="muscle">Goal: Build Muscle</option>
                  <option value="fatloss">Goal: Fat Loss &amp; Cut</option>
                  <option value="strength">Goal: Strength &amp; Power</option>
                  <option value="recomp">Goal: Body Recomposition</option>
                </select>
                <select name="experience" defaultValue="beginner" required>
                  <option value="beginner">Level: Beginner</option>
                  <option value="intermediate">Level: Intermediate</option>
                  <option value="advanced">Level: Advanced</option>
                </select>
              </div>
              <select name="programInterest" defaultValue="Strength Training" required>
                <option value="Strength Training">Program: Strength Training</option>
                <option value="Yoga & Flexibility">Program: Yoga &amp; Flexibility</option>
                <option value="Nutrition Plans">Program: Nutrition Plans</option>
                <option value="Body Transformation">Program: Full Body Transformation</option>
              </select>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating account...' : 'Register & Start'}
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 id="membership-title">Member Login</h2>
            <p>Sign in with your IronFit Elite account to access your saved plan.</p>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                maxLength={254}
                autoComplete="email"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                required
              />
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Signing in...' : 'Login'}
              </button>
            </form>
          </>
        )}

        {status && (
          <p className={`form-status ${status.type}`} role="status">
            {status.message}
          </p>
        )}
      </section>
    </div>
  );
};

export default MembershipSignup;
