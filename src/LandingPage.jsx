
import { useState, useEffect } from 'react';
import AdminPortal from './AdminPortal.jsx';
import './LandingPage.css';

const STORAGE_KEY = 'portalStudents';
const ADMIN_PASSWORD = 'admin123';

const features = [
  {
    icon: '👥',
    title: 'Student Management',
    description:
      'Register, view, update, and manage student information.'
  },
  {
    icon: '📘',
    title: 'Academic Grades',
    description:
      'Manage student grades and academic performance records.'
  },
  {
    icon: '💳',
    title: 'Financial Management',
    description:
      'Monitor student payments and outstanding balances.'
  },
  {
    icon: '📋',
    title: 'Teacher Evaluation',
    description:
      'Manage assigned professors and evaluation records.'
  },
  {
    icon: '🎓',
    title: 'Enrollment History',
    description:
      'Maintain student enrollment and academic history.'
  },
  {
    icon: '📁',
    title: 'Document Management',
    description:
      'Monitor missing credentials and document requirements.'
  }
];

const initialStudents = [
  {
    name: 'Rodney Monasque',
    id: '59835168',
    birthday: 'Not provided',
    course: 'BS Computer Engineering',
    schoolYear: 'Not provided',
    school: 'Holy Cross of Davao College',
    academicRecords: {}
  }
];

// Load existing student records
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return initialStudents;
    }

    const records = JSON.parse(saved);

    return Array.isArray(records)
      ? records
      : initialStudents;

  } catch {
    return initialStudents;
  }
}

function LandingPage() {

  const [students, setStudents] =
    useState(loadStudents);

  const [adminLoggedIn, setAdminLoggedIn] =
    useState(false);

  const [showLogin, setShowLogin] =
    useState(false);

  const [adminPassword, setAdminPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState('');

  // Save all student records
  function saveStudents(updatedStudents) {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedStudents)
    );

    setStudents(updatedStudents);
  }

  // Open administrator login
  function openLogin() {

    setAdminPassword('');
    setShowPassword(false);
    setError('');
    setShowLogin(true);
  }

  // Close administrator login
  function closeLogin() {

    setShowLogin(false);
    setAdminPassword('');
    setShowPassword(false);
    setError('');
  }

  // Close login using Escape
  useEffect(() => {

    if (!showLogin) return;

    function handleEscape(event) {

      if (event.key === 'Escape') {
        setShowLogin(false);
        setAdminPassword('');
        setShowPassword(false);
        setError('');
      }
    }

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {

      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };

  }, [showLogin]);

  // Verify administrator password
  function verifyAdmin(event) {

    event.preventDefault();

    if (adminPassword !== ADMIN_PASSWORD) {

      setError(
        'Incorrect administrator password. Please try again.'
      );

      return;
    }

    setAdminLoggedIn(true);

    closeLogin();

    window.scrollTo(0, 0);
  }

  // Administrator logout
  function logout() {

    setAdminLoggedIn(false);

    closeLogin();

    window.scrollTo(0, 0);
  }

  // Open administrator dashboard
  if (adminLoggedIn) {

    return (

      <AdminPortal
        students={students}
        onSaveStudents={saveStudents}
        onBackHome={logout}
      />

    );
  }

  return (
    <>

      <div className="lp-page">

        {/* Navigation */}

        <header className="lp-navbar">

          <div className="lp-brand">

            <div className="lp-logo">
              🎓
            </div>

            <div>

              <h2>StudentPortal</h2>

              <p>Academic Administration</p>

            </div>

          </div>

          <nav className="lp-nav">

            <a href="#home">
              Home
            </a>

            <a href="#features">
              Features
            </a>

            <button
              type="button"
              onClick={openLogin}
            >

              Administrator Access

            </button>

          </nav>

        </header>

        <main>

          {/* Hero Section */}

          <section
            className="lp-hero"
            id="home"
          >

            <div className="lp-hero-content">

              <span className="lp-tag">

                HOLY CROSS OF DAVAO COLLEGE

              </span>

              <h1>

                Smarter Student Management.
                Simplified.

              </h1>

              <p>

                A centralized academic management system
                designed to streamline student records,
                academic information, financial
                accountabilities, and administrative
                operations.

              </p>

              <button
                type="button"
                className="lp-primary"
                onClick={openLogin}
              >

                Access Admin Dashboard →

              </button>

            </div>

            {/* Dashboard Illustration */}

            <div className="lp-visual">

              <div className="lp-preview">

                <div className="lp-preview-header">

                  <span>AdminPortal</span>

                  <span>● ● ●</span>

                </div>

                <div className="lp-preview-profile">

                  <div className="lp-avatar">

                    🛡️

                  </div>

                  <div>

                    <strong>

                      Administrator Dashboard

                    </strong>

                    <p>

                      Academic Management Overview

                    </p>

                  </div>

                </div>

                <div className="lp-preview-grid">

                  <div>

                    👥 Students

                  </div>

                  <div>

                    📘 Grades

                  </div>

                  <div>

                    💳 Finances

                  </div>

                  <div>

                    📁 Records

                  </div>

                </div>

                <div className="lp-preview-footer">

                  Centralized Academic Management System

                </div>

              </div>

            </div>

          </section>

          {/* Features Section */}

          <section
            className="lp-features"
            id="features"
          >

            <span className="lp-section-label">

              MANAGEMENT FEATURES

            </span>

            <h2>

              Everything you need to manage
              student information.

            </h2>

            <p className="lp-section-description">

              A unified administration platform for
              organizing student records and managing
              academic information efficiently.

            </p>

            <div className="lp-feature-grid">

              {features.map(feature => (

                <article
                  className="lp-feature-card"
                  key={feature.title}
                >

                  <div className="lp-feature-icon">

                    {feature.icon}

                  </div>

                  <h3>

                    {feature.title}

                  </h3>

                  <p>

                    {feature.description}

                  </p>

                </article>

              ))}

            </div>

          </section>

          {/* Call to Action */}

          <section className="lp-cta">

            <h2>

              Ready to manage your academic records?

            </h2>

            <p>

              Access the administrator workspace and
              manage student information in one place.

            </p>

            <button
              type="button"
              onClick={openLogin}
            >

              Access Admin Portal →

            </button>

          </section>

        </main>

        {/* Footer */}

        <footer className="lp-footer">

          <strong>

            Student Information Management System

          </strong>

          <p>

            Holy Cross of Davao College |
            BS Computer Engineering

          </p>

          <p>

            Developed by Rodney Monasque © 2026

          </p>

        </footer>

      </div>

      {/* Administrator Login Modal */}

      {showLogin && (

        <div className="lp-login-overlay">

          <section
            className="lp-login-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-login-title"
          >

            <button
              type="button"
              className="lp-login-close"
              aria-label="Close login"
              onClick={closeLogin}
            >

              ×

            </button>

            <div className="lp-login-icon">

              🛡️

            </div>

            <h2 id="admin-login-title">

              Administrator Access

            </h2>

            <p>

              Enter your administrator password
              to access the management system.

            </p>

            <form onSubmit={verifyAdmin}>

              <label htmlFor="admin-password">

                Administrator Password

              </label>

              <div className="lp-password-wrapper">

                <input
                  id="admin-password"
                  type={
                    showPassword
                      ? 'text'
                      : 'password'
                  }
                  placeholder="Enter administrator password"
                  value={adminPassword}
                  onChange={event => {

                    setAdminPassword(
                      event.target.value
                    );

                    setError('');

                  }}
                  autoComplete="current-password"
                  autoFocus
                  required
                />

                <button
                  type="button"
                  className="lp-password-toggle"
                  onClick={() =>
                    setShowPassword(
                      previous => !previous
                    )
                  }
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >

                  {showPassword ? 'Hide' : 'Show'}

                </button>

              </div>

              {error && (

                <p
                  className="lp-login-error"
                  role="alert"
                >

                  {error}

                </p>

              )}

              <button
                type="submit"
                className="lp-login-submit"
              >

                Access Admin Dashboard →

              </button>

            </form>

            <button
              type="button"
              className="lp-login-back"
              onClick={closeLogin}
            >

              ← Back to Home

            </button>

            <div className="lp-login-footer">

              Administrator Demonstration Access

            </div>

          </section>

        </div>

      )}

    </>
  );
}

export default LandingPage;
