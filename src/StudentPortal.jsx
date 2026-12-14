
import { useState } from 'react';
import StudentManager from './StudentManager.jsx';
import './Portal.css';

// Student information
const student = {
  name: 'Rodney Monasque',
  birthday: 'Not provided',
  course: 'BS Computer Engineering',
  schoolYear: 'Not provided',
  school: 'Holy Cross of Davao College'
};

// Navigation items
const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'information', label: 'Student Information', icon: 'user' },
  { id: 'grades', label: 'Grades', icon: 'book' },
  { id: 'accountabilities', label: 'Accountabilities', icon: 'wallet' },
  { id: 'evaluation', label: 'Teacher Evaluation', icon: 'check' },
  { id: 'enrollment', label: 'Enrollment History', icon: 'history' },
  { id: 'credentials', label: 'Lacking Credentials', icon: 'file' }
];

// Academic information
const academicRecords = {
  grades: {
    title: 'Academic Grades',
    icon: 'book',
    columns: ['Subject Code', 'Subject', 'Grade', 'Semester'],
    records: [],
    message: 'No grade information available.'
  },
  accountabilities: {
    title: 'Financial Accountabilities',
    icon: 'wallet',
    columns: ['Description', 'Amount', 'Payment', 'Balance'],
    records: [],
    message: 'No financial information available.'
  },
  evaluation: {
    title: 'Current Professors',
    icon: 'check',
    columns: ['Professor', 'Subject', 'Evaluation Status'],
    records: [],
    message: 'No professor information available.'
  },
  enrollment: {
    title: 'Enrollment History',
    icon: 'history',
    columns: ['School Year', 'Semester', 'Course', 'Status'],
    records: [],
    message: 'No enrollment history available.'
  },
  credentials: {
    title: 'Lacking Credentials',
    icon: 'file',
    columns: ['Required Document', 'Status', 'Remarks'],
    records: [],
    message: 'No credential information available.'
  }
};

// Reusable icons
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
    close: 'M6 6l12 12 M18 6L6 18'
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

// Student information component
function StudentInformation() {
  const details = [
    ['Full Name', student.name],
    ['Birthday', student.birthday],
    ['Course', student.course],
    ['School Year', student.schoolYear]
  ];

  return (
    <section className="sp-panel">
      <div className="sp-panel-heading">
        <Icon name="user" />
        <h2>Student Information</h2>
      </div>

      <div className="sp-profile">
        <div className="sp-avatar">RM</div>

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

// Reusable academic records table
function RecordTable({
  title,
  icon,
  columns,
  records,
  message
}) {
  return (
    <section className="sp-panel">
      <div className="sp-panel-heading">
        <Icon name={icon} />
        <h2>{title}</h2>
      </div>

      <div className="sp-table-wrapper">
        <table className="sp-table">
          <thead>
            <tr>
              {columns.map(column => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div className="sp-empty">
                    <Icon name={icon} size={36} />
                    <p>{message}</p>
                  </div>
                </td>
              </tr>
            ) : (
              records.map((record, index) => (
                <tr key={index}>
                  {record.map((value, cellIndex) => (
                    <td key={cellIndex}>{value}</td>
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

// Dashboard shortcut cards
function DashboardCard({
  icon,
  title,
  description,
  onClick
}) {
  return (
    <button className="sp-shortcut" onClick={onClick}>
      <div className="sp-card-icon">
        <Icon name={icon} size={25} />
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

// Main student portal
function StudentPortal() {
  const [activePage, setActivePage] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showManager, setShowManager] = useState(false);

  function navigate(page) {
    setActivePage(page);
    setMenuOpen(false);
  }

  const currentPage = navigation.find(
    item => item.id === activePage
  );

  function renderPage() {
    if (activePage === 'information') {
      return <StudentInformation />;
    }

    if (activePage !== 'dashboard') {
      return <RecordTable {...academicRecords[activePage]} />;
    }

    return (
      <>
        <section className="sp-welcome">
          <div className="sp-welcome-text">
            <span>STUDENT ACADEMIC PORTAL</span>
            <h1>Welcome, Rodney!</h1>
            <p>{student.school}</p>
            <p>{student.course}</p>
          </div>

          <div className="sp-welcome-icon">
            <Icon name="cap" size={115} />
          </div>
        </section>

        <StudentInformation />

        <div className="sp-section-title">
          <h2>Academic Overview</h2>
          <p>Access your academic information and records.</p>
        </div>

        <div className="sp-card-grid">
          <DashboardCard
            icon="book"
            title="Grades"
            description="View your academic grades."
            onClick={() => navigate('grades')}
          />

          <DashboardCard
            icon="wallet"
            title="Accountabilities"
            description="Review your financial information."
            onClick={() => navigate('accountabilities')}
          />

          <DashboardCard
            icon="check"
            title="Teacher Evaluation"
            description="View your current professors."
            onClick={() => navigate('evaluation')}
          />

          <DashboardCard
            icon="history"
            title="Enrollment History"
            description="Review your enrollment records."
            onClick={() => navigate('enrollment')}
          />

          <DashboardCard
            icon="file"
            title="Lacking Credentials"
            description="Review your document requirements."
            onClick={() => navigate('credentials')}
          />
        </div>

        <button
          className="sp-manager-button"
          onClick={() => setShowManager(true)}
        >
          Manage Student Records
          <Icon name="arrow" size={18} />
        </button>
      </>
    );
  }

  return (
    <>
      <div className="sp-shell" hidden={showManager}>

        {menuOpen && (
          <button
            className="sp-overlay"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <aside className={`sp-sidebar ${menuOpen ? 'sp-open' : ''}`}>
          <div className="sp-brand">
            <div className="sp-logo">
              <Icon name="cap" size={27} />
            </div>

            <div>
              <h2>StudentPortal</h2>
              <span>Academic Management</span>
            </div>
          </div>

          <p className="sp-menu-label">MAIN MENU</p>

          <nav className="sp-navigation">
            {navigation.map(item => (
              <button
                key={item.id}
                className={
                  activePage === item.id
                    ? 'sp-nav-item sp-active'
                    : 'sp-nav-item'
                }
                aria-current={
                  activePage === item.id ? 'page' : undefined
                }
                onClick={() => navigate(item.id)}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="sp-sidebar-bottom">
            <div className="sp-small-avatar">RM</div>

            <div>
              <strong>{student.name}</strong>
              <p>Student Account</p>
            </div>
          </div>
        </aside>

        <main className="sp-main">
          <header className="sp-topbar">
            <div className="sp-topbar-left">
              <button
                className="sp-menu-toggle"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <Icon name={menuOpen ? 'close' : 'menu'} />
              </button>

              <div>
                <h2>{currentPage.label}</h2>
                <p>Student Portal / {currentPage.label}</p>
              </div>
            </div>

            <div className="sp-topbar-profile">
              <div className="sp-small-avatar">RM</div>

              <div>
                <strong>{student.name}</strong>
                <p>Student</p>
              </div>
            </div>
          </header>

          <div className="sp-content">
            {renderPage()}

            <footer className="sp-footer">
              Student Academic Portal | {student.school}
            </footer>
          </div>
        </main>
      </div>

      <div
        className="sp-original-manager"
        hidden={!showManager}
      >
        <button
          className="sp-back-button"
          onClick={() => setShowManager(false)}
        >
          ← Back to Academic Portal
        </button>

        <StudentManager />
      </div>
    </>
  );
}

export default StudentPortal;
