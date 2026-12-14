
import { useState, useEffect, useRef } from 'react';
import {
  academicRecords,
  getRecords,
  formatRecordValue
} from './academicRecords.js';
import './Portal.css';
import './SidebarCollapse.css';

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'information', label: 'Student Information', icon: 'user' },
  { id: 'grades', label: 'Grades', icon: 'book' },
  { id: 'accountabilities', label: 'Accountabilities', icon: 'wallet' },
  { id: 'evaluation', label: 'Teacher Evaluation', icon: 'check' },
  { id: 'enrollment', label: 'Enrollment History', icon: 'history' },
  { id: 'credentials', label: 'Lacking Credentials', icon: 'file' }
];

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

// Reusable Icons
function Icon({ name, size = 21 }) {
  const paths = {

    dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',

    user: 'M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2 M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',

    book: 'M4 19V4h13a3 3 0 0 1 3 3v14H6a2 2 0 0 1 0-4h14',

    wallet: 'M20 8V5H4v14h16v-4 M16 8h6v7h-6a3.5 3.5 0 0 1 0-7z',

    check: 'M8 4H4v17h16V4h-4 M8 2h8v5H8z M8 13l3 3 5-6',

    history: 'M3 12a9 9 0 1 0 3-7 M3 3v6h6 M12 7v5l4 2',

    file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h8',

    cap: 'M2 9l10-5 10 5-10 5z M6 11v6c4 3 8 3 12 0v-6 M22 9v8',

    arrow: 'M5 12h14 M13 6l6 6-6 6',

    menu: 'M3 6h18 M3 12h18 M3 18h18',

    close: 'M6 6l12 12 M18 6L6 18',

    chevron: 'M6 9l6 6 6-6',

    collapse: 'M3 4h18v16H3z M9 4v16 M16 8l-4 4 4 4',

    expand: 'M3 4h18v16H3z M9 4v16 M13 8l4 4-4 4',

    logout: 'M10 17l5-5-5-5 M15 12H3 M14 3h6v18h-6'
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.file} />
    </svg>
  );
}

// Student Information
function StudentInformation({ student }) {
  const details = [
    ['Full Name', student.name],
    ['Birthday', student.birthday || 'Not provided'],
    ['Course', student.course],
    ['School Year', student.schoolYear || 'Not provided']
  ];

  return (
    <section className="sp-panel">

      <div className="sp-panel-heading">
        <Icon name="user" />
        <h2>Student Information</h2>
      </div>

      <div className="sp-profile">

        <div className="sp-avatar">
          {getInitials(student.name)}
        </div>

        <div>
          <h3>{student.name}</h3>
          <p>{student.course}</p>
        </div>

      </div>

      <div className="sp-info-list">

        {details.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}

      </div>

    </section>
  );
}

// Format financial amounts
function formatMoney(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
  }).format(value);
}

// Financial Summary
function FinancialSummary({ records }) {

  const totals = records.reduce(
    (result, record) => ({
      amount: result.amount + (Number(record[1]) || 0),
      payment: result.payment + (Number(record[2]) || 0),
      balance: result.balance + (Number(record[3]) || 0)
    }),
    {
      amount: 0,
      payment: 0,
      balance: 0
    }
  );

  return (
    <div className="sp-finance-summary">

      <article>
        <span>Total Amount</span>
        <strong>{formatMoney(totals.amount)}</strong>
      </article>

      <article>
        <span>Total Payments</span>
        <strong className="sp-paid-value">
          {formatMoney(totals.payment)}
        </strong>
      </article>

      <article>
        <span>Outstanding Balance</span>
        <strong className="sp-balance-value">
          {formatMoney(totals.balance)}
        </strong>
      </article>

    </div>
  );
}

// Read-only Academic Records
function RecordTable({ student, category }) {

  const config = academicRecords[category];
  const records = getRecords(student, category);

  return (
    <section className="sp-panel">

      <div className="sp-panel-heading">

        <Icon name={config.icon} />

        <h2>{config.title}</h2>

      </div>

      {category === 'accountabilities' &&
        records.length > 0 && (

          <FinancialSummary records={records} />

        )
      }

      <div className="sp-record-meta">

        <span>
          {records.length} {
            records.length === 1 ? 'record' : 'records'
          }
        </span>

        <span className="sp-readonly-label">
          View Only
        </span>

      </div>

      <div className="sp-table-wrapper">

        <table className="sp-table">

          <thead>
            <tr>

              {config.columns.map(column => (
                <th key={column}>
                  {column}
                </th>
              ))}

            </tr>
          </thead>

          <tbody>

            {records.length === 0 ? (

              <tr>

                <td colSpan={config.columns.length}>

                  <div className="sp-empty">

                    <Icon
                      name={config.icon}
                      size={36}
                    />

                    <p>{config.message}</p>

                  </div>

                </td>

              </tr>

            ) : (

              records.map((record, index) => (

                <tr key={index}>

                  {config.columns.map((column, i) => (

                    <td key={column}>

                      {formatRecordValue(
                        category,
                        i,
                        record[i]
                      )}

                    </td>

                  ))}

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

// Dashboard Shortcut Card
function DashboardCard({
  icon,
  title,
  description,
  count,
  onClick
}) {
  return (
    <button
      type="button"
      className="sp-shortcut"
      onClick={onClick}
    >

      <div className="sp-shortcut-top">

        <div className="sp-card-icon">
          <Icon name={icon} size={25} />
        </div>

        <span className="sp-record-badge">
          {count} {count === 1 ? 'record' : 'records'}
        </span>

      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="sp-card-link">
        View Details
        <Icon name="arrow" size={17} />
      </span>

    </button>
  );
}

// Main Student Portal
function StudentPortal({
  student,
  onBackHome
}) {

  const [activePage, setActivePage] =
    useState('dashboard');

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [sidebarCollapsed, setSidebarCollapsed] =
    useState(false);

  const [accountMenuOpen, setAccountMenuOpen] =
    useState(false);

  const accountRef = useRef(null);

  const initials = getInitials(student.name);

  const currentPage = navigation.find(
    item => item.id === activePage
  );

  useEffect(() => {

    function handleOutsideClick(event) {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setAccountMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener(
      'mousedown',
      handleOutsideClick
    );

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {

      document.removeEventListener(
        'mousedown',
        handleOutsideClick
      );

      document.removeEventListener(
        'keydown',
        handleEscape
      );

    };

  }, []);

  function navigate(page) {
    setActivePage(page);
    setMenuOpen(false);
    setAccountMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }

  function logout() {
    setAccountMenuOpen(false);
    setMenuOpen(false);
    onBackHome();
  }

  // Display Selected Academic Section
  function renderPage() {

    if (activePage === 'information') {
      return (
        <StudentInformation student={student} />
      );
    }

    if (activePage !== 'dashboard') {
      return (
        <RecordTable
          student={student}
          category={activePage}
        />
      );
    }

    return (
      <>

        {/* Premium Welcome Banner */}
        <section className="sp-welcome">

          <div className="sp-welcome-text">

            <span>
              STUDENT ACADEMIC PORTAL
            </span>

            <h1>
              Welcome, {student.name.trim().split(/\s+/)[0]}!
            </h1>

            <p>
              {student.school || 'Holy Cross of Davao College'}
            </p>

            <p>{student.course}</p>

          </div>

          <div className="sp-welcome-icon">
            <Icon name="cap" size={115} />
          </div>

        </section>

        <StudentInformation student={student} />

        {/* Academic Overview */}
        <div className="sp-section-title">

          <h2>Academic Overview</h2>

          <p>
            Access your academic information and records.
          </p>

        </div>

        <div className="sp-card-grid">

          {navigation
            .filter(item => academicRecords[item.id])
            .map(item => (

              <DashboardCard

                key={item.id}

                icon={item.icon}

                title={item.label}

                description={
                  academicRecords[item.id].description
                }

                count={
                  getRecords(student, item.id).length
                }

                onClick={() => navigate(item.id)}

              />

            ))}

        </div>

      </>
    );
  }

  return (
    <div
      className={
        `sp-shell${sidebarCollapsed ? ' sp-collapsed' : ''}`
      }
    >

      {/* Mobile Overlay */}
      {menuOpen && (

        <button
          type="button"
          className="sp-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />

      )}

      {/* Sidebar */}
      <aside
        id="student-sidebar"
        className={`sp-sidebar ${menuOpen ? 'sp-open' : ''}`}
      >

        <div className="sp-brand">

          <div className="sp-logo">
            <Icon name="cap" size={27} />
          </div>

          <div>
            <h2>StudentPortal</h2>
            <span>Academic Management</span>
          </div>

        </div>

        <p className="sp-menu-label">
          MAIN MENU
        </p>

        <nav className="sp-navigation">

          {navigation.map(item => (

            <button
              type="button"
              key={item.id}
              title={item.label}
              aria-label={item.label}
              className={
                activePage === item.id
                  ? 'sp-nav-item sp-active'
                  : 'sp-nav-item'
              }
              aria-current={
                activePage === item.id
                  ? 'page'
                  : undefined
              }
              onClick={() => navigate(item.id)}
            >

              <Icon name={item.icon} />

              <span>{item.label}</span>

            </button>

          ))}

        </nav>

        {/* Sidebar Student Account */}
        <div className="sp-sidebar-bottom">

          <div className="sp-small-avatar">
            {initials}
          </div>

          <div>
            <strong>{student.name}</strong>
            <p>Student Account</p>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="sp-main">

        <header className="sp-topbar">

          <div className="sp-topbar-left">

            {/* Desktop Sidebar Toggle */}
            <button
              type="button"
              className="sp-desktop-toggle"
              aria-label={
                sidebarCollapsed
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
              }
              title={
                sidebarCollapsed
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
              }
              aria-controls="student-sidebar"
              aria-expanded={!sidebarCollapsed}
              onClick={() =>
                setSidebarCollapsed(previous => !previous)
              }
            >

              <Icon
                name={
                  sidebarCollapsed
                    ? 'expand'
                    : 'collapse'
                }
              />

            </button>

            {/* Mobile Toggle */}
            <button
              type="button"
              className="sp-menu-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >

              <Icon
                name={menuOpen ? 'close' : 'menu'}
              />

            </button>

            <div>

              <h2>{currentPage.label}</h2>

              <p>
                Student Portal / {currentPage.label}
              </p>

            </div>

          </div>

          {/* Account Profile */}
          <div
            className="sp-account-wrapper"
            ref={accountRef}
          >

            <button
              type="button"
              className="sp-account-trigger"
              aria-label="Open student account options"
              aria-expanded={accountMenuOpen}
              onClick={() =>
                setAccountMenuOpen(!accountMenuOpen)
              }
            >

              <div className="sp-small-avatar">
                {initials}
              </div>

              <div className="sp-account-name">

                <strong>{student.name}</strong>

                <p>Student</p>

              </div>

              <span className="sp-account-arrow">

                <Icon
                  name="chevron"
                  size={18}
                />

              </span>

            </button>

            {/* Logout-only Dropdown */}
            {accountMenuOpen && (

              <div className="sp-account-dropdown">

                <div className="sp-dropdown-heading">

                  <span>STUDENT ACCOUNT</span>

                  <strong>{student.name}</strong>

                  <p>
                    Student ID: {student.id}
                  </p>

                </div>

                <button
                  type="button"
                  className="sp-account-option sp-logout"
                  onClick={logout}
                >

                  <Icon name="logout" size={19} />

                  Logout

                </button>

              </div>

            )}

          </div>

        </header>

        {/* Academic Content */}
        <div className="sp-content">

          {renderPage()}

          <footer className="sp-footer">

            Student Academic Portal | {
              student.school || 'Holy Cross of Davao College'
            }

          </footer>

        </div>

      </main>

    </div>
  );
}

export default StudentPortal;
