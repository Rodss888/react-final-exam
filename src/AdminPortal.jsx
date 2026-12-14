
import { useState } from 'react';
import StudentProfile from './StudentProfile.jsx';
import './AdminPortal.css';

// ========================================
// ACADEMIC MANAGEMENT MODULES
// ========================================

const modules = {
  grades: {
    label: 'Academic Grades',
    icon: 'book',
    columns: ['Subject Code', 'Subject', 'Grade', 'Semester']
  },
  accountabilities: {
    label: 'Financial Records',
    icon: 'wallet',
    columns: ['Description', 'Amount', 'Payment', 'Balance']
  },
  evaluation: {
    label: 'Teacher Evaluation',
    icon: 'clipboard',
    columns: ['Professor', 'Subject', 'Evaluation Status']
  },
  enrollment: {
    label: 'Enrollment History',
    icon: 'history',
    columns: ['School Year', 'Semester', 'Course', 'Status']
  },
  credentials: {
    label: 'Lacking Credentials',
    icon: 'file',
    columns: ['Required Document', 'Status', 'Remarks']
  }
};

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'students', label: 'Student Records', icon: 'users' },

  ...Object.entries(modules).map(([id, item]) => ({
    id,
    label: item.label,
    icon: item.icon
  })),

  { id: 'reports', label: 'Reports', icon: 'chart' }
];

const emptyStudent = {
  name: '',
  id: '',
  birthday: '',
  course: '',
  schoolYear: ''
};

const chartColors = [
  '#B45324',
  '#EA8538',
  '#D4A373',
  '#49413B',
  '#8D6E63',
  '#B8A28D'
];

// ========================================
// REUSABLE SVG ICONS
// ========================================

function Icon({ name, size = 21 }) {
  const paths = {
    dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    users: 'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a5 5 0 0 0-4-5 M16 2a4 4 0 0 1 0 8',
    book: 'M4 19V4h13a3 3 0 0 1 3 3v14H6a2 2 0 0 1 0-4h14',
    wallet: 'M20 8V5H4v14h16v-4 M16 8h6v7h-6a3.5 3.5 0 0 1 0-7z',
    clipboard: 'M8 4H4v17h16V4h-4 M8 2h8v5H8z M8 13l3 3 5-6',
    history: 'M3 12a9 9 0 1 0 3-7 M3 3v6h6 M12 7v5l4 2',
    file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h8',
    chart: 'M3 3v18h18 M8 16v-5 M13 16V7 M18 16V4',
    cap: 'M2 9l10-5 10 5-10 5z M6 11v6c4 3 8 3 12 0v-6 M22 9v8',
    shield: 'M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6z M8 12l3 3 5-6',
    search: 'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M16 16l5 5',
    plus: 'M12 5v14 M5 12h14',
    edit: 'M12 20H4V4h8 M15 4l5 5 M8 16l1-5L18 2l4 4-9 9z',
    trash: 'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    logout: 'M10 17l5-5-5-5 M15 12H3 M14 3h6v18h-6',
    collapse: 'M3 4h18v16H3z M9 4v16 M16 8l-4 4 4 4',
    expand: 'M3 4h18v16H3z M9 4v16 M13 8l4 4-4 4',
    download: 'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',
    close: 'M6 6l12 12 M18 6L6 18',
    user: 'M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2 M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'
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

// ========================================
// HELPER FUNCTIONS
// ========================================

function initials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

function money(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
  }).format(Number(value) || 0);
}

function getRecords(student, category) {
  const records = student?.academicRecords?.[category];

  return Array.isArray(records) ? records : [];
}

function displayValue(category, index, value) {
  if (
    category === 'accountabilities' &&
    index > 0 &&
    value !== '' &&
    value != null &&
    Number.isFinite(Number(value))
  ) {
    return money(value);
  }

  return value === '' || value == null ? '—' : value;
}

// ========================================
// DASHBOARD STATISTICS
// ========================================

function StatCard({ icon, label, value, description }) {
  return (
    <article className="adm-stat">

      <div className="adm-stat-icon">
        <Icon name={icon} size={24} />
      </div>

      <p>{label}</p>
      <h2>{value}</h2>
      <small>{description}</small>

    </article>
  );
}

// ========================================
// COURSE DISTRIBUTION CHART
// ========================================

function CourseChart({ students }) {
  const counts = new Map();

  students.forEach(student => {
    const course =
      String(student.course || '').trim() || 'Unspecified';

    const key = course.toLowerCase();
    const previous = counts.get(key);

    counts.set(key, {
      course: previous?.course || course,
      count: (previous?.count || 0) + 1
    });
  });

  const courses = Array.from(counts.values())
    .sort((a, b) => b.count - a.count);

  let position = 0;

  const segments = courses.map((item, index) => {
    const start = position;

    position += item.count / students.length * 100;

    return `${chartColors[index % chartColors.length]} ${start}% ${position}%`;
  });

  const gradient = segments.length
    ? `conic-gradient(${segments.join(', ')})`
    : '#e2e8f0';

  return (
    <section className="adm-panel">

      <div className="adm-panel-heading">
        <div>
          <h2>Course Distribution</h2>
          <p>Registered students by academic program</p>
        </div>
      </div>

      <div className="adm-chart-layout">

        <div
          className="adm-donut"
          style={{ background: gradient }}
        >
          <div className="adm-donut-center">
            <strong>{students.length}</strong>
            <span>Students</span>
          </div>
        </div>

        <div className="adm-chart-legend">

          {courses.length === 0 && (
            <p>No students registered.</p>
          )}

          {courses.map((item, index) => {
            const percentage =
              item.count / students.length * 100;

            const color =
              chartColors[index % chartColors.length];

            return (
              <div
                className="adm-legend-item"
                key={item.course}
              >

                <div className="adm-legend-title">

                  <span
                    className="adm-color-dot"
                    style={{ background: color }}
                  />

                  <strong>{item.course}</strong>

                </div>

                <div className="adm-progress-track">
                  <div
                    style={{
                      width: `${percentage}%`,
                      background: color
                    }}
                  />
                </div>

                <small>
                  {item.count} students · {percentage.toFixed(1)}%
                </small>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

// ========================================
// ADD AND EDIT STUDENT FORM
// ========================================

function StudentForm({
  student,
  students,
  onSave,
  onClose
}) {
  const [form, setForm] = useState(
    student
      ? {
          name: student.name || '',
          id: student.id || '',
          course: student.course || '',

          birthday:
            /^\d{4}-\d{2}-\d{2}$/.test(student.birthday || '')
              ? student.birthday
              : '',

          schoolYear:
            student.schoolYear === 'Not provided'
              ? ''
              : student.schoolYear || ''
        }
      : { ...emptyStudent }
  );

  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const id = form.id.trim();
    const course = form.course.trim();

    if (!name || !id || !course) {
      setError('Please complete all required fields.');
      return;
    }

    const duplicate = students.some(item =>
      item.id === id && item.id !== student?.id
    );

    if (duplicate) {
      setError('Student ID already exists.');
      return;
    }

    const updatedStudent = {
      ...student,
      name,
      id,
      course,
      birthday: form.birthday || 'Not provided',
      schoolYear: form.schoolYear.trim() || 'Not provided',
      school: student?.school || 'Holy Cross of Davao College',
      academicRecords: student?.academicRecords || {}
    };

    try {
      onSave(updatedStudent);
    } catch {
      setError('Unable to save student information.');
    }
  }

  return (
    <section className="adm-panel adm-form-panel">

      <div className="adm-panel-heading">

        <div>
          <h2>
            {student ? 'Edit Student' : 'Add New Student'}
          </h2>

          <p>Complete the student information below.</p>
        </div>

        <button
          type="button"
          className="adm-icon-button"
          onClick={onClose}
          aria-label="Close student form"
        >
          <Icon name="close" />
        </button>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="adm-form-grid">

          {[
            ['name', 'Full Name', 'text', true],
            ['id', 'Student ID', 'text', true],
            ['birthday', 'Birthday', 'date', false],
            ['course', 'Course', 'text', true],
            ['schoolYear', 'School Year', 'text', false]
          ].map(([key, label, type, required]) => (

            <label key={key}>

              <span>
                {label}{required ? ' *' : ''}
              </span>

              <input
                type={type}
                value={form[key]}
                placeholder={
                  key === 'schoolYear'
                    ? '2026 - 2027'
                    : `Enter ${label.toLowerCase()}`
                }
                onChange={event => {
                  setForm(previous => ({
                    ...previous,
                    [key]: event.target.value
                  }));

                  setError('');
                }}
                required={required}
                autoFocus={key === 'name'}
              />

            </label>

          ))}

        </div>

        {error && (
          <p className="adm-error" role="alert">
            {error}
          </p>
        )}

        <div className="adm-form-actions">

          <button
            type="submit"
            className="adm-primary"
          >
            {student ? 'Save Changes' : 'Add Student'}
          </button>

          <button
            type="button"
            className="adm-secondary"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </form>

    </section>
  );
}

// ========================================
// ACADEMIC RECORDS MANAGEMENT
// ========================================

function AcademicManager({
  category,
  student,
  onSave
}) {
  const config = modules[category];
  const records = getRecords(student, category);

  const [form, setForm] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  function openForm(index = null) {
    setEditingIndex(index);

    setForm(
      index === null
        ? config.columns.map(() => '')
        : config.columns.map((_, i) =>
            String(records[index][i] ?? '')
          )
    );

    setError('');
    setNotice('');
  }

  function closeForm() {
    setForm(null);
    setEditingIndex(null);
    setError('');
  }

  function updateField(index, value) {
    setForm(previous =>
      previous.map((item, i) =>
        i === index ? value : item
      )
    );

    setError('');
  }

  function saveRecord(event) {
    event.preventDefault();

    const values = form.map(value =>
      String(value).trim()
    );

    const missing = values.some((value, index) => {

      if (
        category === 'accountabilities' &&
        index === 3
      ) {
        return false;
      }

      if (
        category === 'credentials' &&
        index === 2
      ) {
        return false;
      }

      return !value;
    });

    if (missing) {
      setError('Please complete all required fields.');
      return;
    }

    // Automatic financial balance calculation

    if (category === 'accountabilities') {
      const amount = Number(values[1]);
      const payment = Number(values[2]);

      if (
        !Number.isFinite(amount) ||
        !Number.isFinite(payment) ||
        amount < 0 ||
        payment < 0 ||
        payment > amount
      ) {
        setError(
          'Enter valid amounts. Payment cannot exceed the total amount.'
        );

        return;
      }

      const amountCents = Math.round(amount * 100);
      const paymentCents = Math.round(payment * 100);

      values[1] = (amountCents / 100).toFixed(2);
      values[2] = (paymentCents / 100).toFixed(2);

      values[3] = (
        (amountCents - paymentCents) / 100
      ).toFixed(2);
    }

    const updatedRecords = editingIndex === null

      ? [...records, values]

      : records.map((record, index) =>
          index === editingIndex
            ? values
            : record
        );

    try {
      onSave(updatedRecords);

      setNotice(
        editingIndex === null
          ? 'Record added successfully.'
          : 'Record updated successfully.'
      );

      closeForm();

    } catch {
      setError('Unable to save academic record.');
    }
  }

  function deleteRecord(index) {
    if (!window.confirm('Delete this academic record?')) {
      return;
    }

    try {
      onSave(
        records.filter((_, i) => i !== index)
      );

      closeForm();
      setNotice('Record deleted successfully.');

    } catch {
      setError('Unable to delete record.');
    }
  }

  function renderField(column, index) {
    const value = form[index] ?? '';

    // Read-only calculated balance

    if (
      category === 'accountabilities' &&
      index === 3
    ) {
      const balance = Math.max(
        0,
        Number(form[1] || 0) -
        Number(form[2] || 0)
      );

      return (
        <input
          value={
            Number.isFinite(balance)
              ? balance.toFixed(2)
              : ''
          }
          readOnly
        />
      );
    }

    const options = {
      Semester: [
        '1st Semester',
        '2nd Semester',
        'Summer'
      ],

      'Evaluation Status': [
        'Pending',
        'Completed'
      ],

      Status: category === 'credentials'
        ? [
            'Missing',
            'Pending',
            'Submitted',
            'Verified'
          ]
        : [
            'Enrolled',
            'Completed',
            'Withdrawn'
          ]
    };

    if (options[column]) {
      const choices = Array.from(
        new Set([
          ...options[column],
          ...(value ? [value] : [])
        ])
      );

      return (
        <select
          value={value}
          onChange={event =>
            updateField(index, event.target.value)
          }
          required
        >

          <option value="">
            Select {column}
          </option>

          {choices.map(option => (

            <option
              key={option}
              value={option}
            >
              {option}
            </option>

          ))}

        </select>
      );
    }

    const isMoney =
      category === 'accountabilities' &&
      (index === 1 || index === 2);

    return (
      <input
        type={isMoney ? 'number' : 'text'}
        min={isMoney ? '0' : undefined}
        step={isMoney ? '0.01' : undefined}
        placeholder={`Enter ${column.toLowerCase()}`}
        value={value}
        onChange={event =>
          updateField(index, event.target.value)
        }
        required={column !== 'Remarks'}
      />
    );
  }

  return (
    <section className="adm-panel">

      <div className="adm-panel-heading">

        <div>
          <h2>{config.label}</h2>
          <p>{records.length} assigned records</p>
        </div>

        <button
          type="button"
          className="adm-primary"
          onClick={() => openForm()}
        >
          <Icon name="plus" size={17} />
          Add Record
        </button>

      </div>

      {notice && (
        <p className="adm-success" role="status">
          {notice}
        </p>
      )}

      {error && !form && (
        <p className="adm-error" role="alert">
          {error}
        </p>
      )}

      {form && (

        <form
          className="adm-academic-form"
          onSubmit={saveRecord}
        >

          <h3>
            {editingIndex === null
              ? 'Add New Record'
              : 'Edit Record'}
          </h3>

          <div className="adm-form-grid">

            {config.columns.map((column, index) => (

              <label key={column}>

                <span>{column}</span>

                {renderField(column, index)}

              </label>

            ))}

          </div>

          {error && (
            <p className="adm-error" role="alert">
              {error}
            </p>
          )}

          <div className="adm-form-actions">

            <button
              type="submit"
              className="adm-primary"
            >
              {editingIndex === null
                ? 'Save Record'
                : 'Save Changes'}
            </button>

            <button
              type="button"
              className="adm-secondary"
              onClick={closeForm}
            >
              Cancel
            </button>

          </div>

        </form>

      )}

      <div className="adm-table-wrapper">

        <table className="adm-table">

          <thead>
            <tr>

              {config.columns.map(column => (
                <th key={column}>{column}</th>
              ))}

              <th>Actions</th>

            </tr>
          </thead>

          <tbody>

            {records.length === 0 ? (

              <tr>

                <td colSpan={config.columns.length + 1}>

                  <div className="adm-empty">

                    <Icon
                      name={config.icon}
                      size={35}
                    />

                    <p>No records available.</p>

                  </div>

                </td>

              </tr>

            ) : (

              records.map((record, index) => (

                <tr key={index}>

                  {config.columns.map((column, i) => (

                    <td key={column}>
                      {displayValue(category, i, record[i])}
                    </td>

                  ))}

                  <td>

                    <div className="adm-actions">

                      <button
                        type="button"
                        className="adm-edit"
                        onClick={() => openForm(index)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="adm-delete"
                        onClick={() => deleteRecord(index)}
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

// ========================================
// CSV FILE EXPORT
// ========================================

function downloadCSV(filename, rows) {
  const csv = rows.map(row =>

    row.map(value => {
      let text = String(value ?? '');

      // Prevent spreadsheet formula injection
      if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;

    }).join(',')

  ).join('\r\n');

  const blob = new Blob(
    ['\uFEFF', csv],
    { type: 'text/csv;charset=utf-8;' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

// ========================================
// MAIN ADMINISTRATOR PORTAL
// ========================================

function AdminPortal({
  students,
  onSaveStudents,
  onBackHome
}) {
  const [page, setPage] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [sort, setSort] = useState('name');

  const [selectedId, setSelectedId] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [returnToProfile, setReturnToProfile] =
    useState(false);

  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  // Selected student

  const selectedStudent = students.find(
    student => student.id === selectedId
  );

  // Available academic programs

  const courses = [...new Set(
    students.map(student => student.course).filter(Boolean)
  )].sort();

  const totalCourses = new Set(
    students
      .map(student =>
        String(student.course || '').trim().toLowerCase()
      )
      .filter(Boolean)
  ).size;

  // Total assigned academic records

  const totalRecords = students.reduce(
    (total, student) =>
      total + Object.keys(modules).reduce(
        (count, category) =>
          count + getRecords(student, category).length,
        0
      ),
    0
  );

  // Total outstanding financial balance

  const totalBalance = students.reduce(
    (total, student) =>
      total + getRecords(
        student,
        'accountabilities'
      ).reduce(
        (sum, record) =>
          sum + (Number(record[3]) || 0),
        0
      ),
    0
  );

  // Search, filter, and sort student records

  const filteredStudents = students
    .filter(student => {

      const matchesSearch = [
        student.name,
        student.id,
        student.course
      ].some(value =>
        String(value || '')
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      );

      return matchesSearch &&
        (
          !courseFilter ||
          student.course === courseFilter
        );

    })
    .sort((a, b) =>

      String(a[sort] || '').localeCompare(
        String(b[sort] || ''),
        undefined,
        { numeric: true }
      )

    );

  // Dynamic page title

  const pageTitle = page === 'profile'

    ? 'Student Profile'

    : navigation.find(
        item => item.id === page
      )?.label || 'Dashboard';

  // ======================================
  // NAVIGATION
  // ======================================

  function navigate(nextPage) {
    setPage(nextPage);
    setShowForm(false);
    setEditingStudent(null);
    setReturnToProfile(false);
    setNotice('');
    setError('');
    setSearch('');
    setCourseFilter('');

    window.scrollTo(0, 0);
  }

  // ======================================
  // STUDENT MANAGEMENT FUNCTIONS
  // ======================================

  function openAddStudent() {
    navigate('students');

    setEditingStudent(null);
    setShowForm(true);
  }

  function openEditStudent(student, fromProfile = false) {
    navigate('students');

    setEditingStudent(student);
    setReturnToProfile(fromProfile);
    setShowForm(true);
  }

  function closeStudentForm() {
    const shouldReturn = returnToProfile;

    setShowForm(false);
    setEditingStudent(null);
    setReturnToProfile(false);

    if (shouldReturn) {
      navigate('profile');
    }
  }

  function saveStudent(student) {
    const previousId = editingStudent?.id;

    const updatedStudents = editingStudent

      ? students.map(item =>
          item.id === previousId
            ? student
            : item
        )

      : [...students, student];

    onSaveStudents(updatedStudents);

    if (
      selectedId === previousId ||
      returnToProfile
    ) {
      setSelectedId(student.id);
    }

    const shouldReturn = returnToProfile;

    setShowForm(false);
    setEditingStudent(null);
    setReturnToProfile(false);

    if (shouldReturn) {
      navigate('profile');
    } else {
      setNotice(
        'Student information saved successfully.'
      );
    }
  }

  function deleteStudent(student) {
    const confirmed = window.confirm(
      `Delete ${student.name} and all associated academic records?`
    );

    if (!confirmed) return;

    try {
      onSaveStudents(
        students.filter(
          item => item.id !== student.id
        )
      );

      if (selectedId === student.id) {
        setSelectedId('');
      }

      setNotice('Student deleted successfully.');
      setError('');
      setShowForm(false);
      setEditingStudent(null);
      setReturnToProfile(false);

    } catch {
      setError('Unable to delete student.');
    }
  }

  function clearAllRecords() {
    if (!students.length) return;

    const confirmed = window.prompt(
      'This permanently removes all saved students and academic records in this browser. Type DELETE to confirm.'
    );

    if (confirmed !== 'DELETE') return;

    try {
      onSaveStudents([]);

      setSelectedId('');
      setEditingStudent(null);
      setShowForm(false);
      setReturnToProfile(false);

      setNotice(
        'All student records have been cleared.'
      );

      setError('');

    } catch {
      setError('Unable to clear student records.');
    }
  }

  // ======================================
  // STUDENT PROFILE
  // ======================================

  function openStudentProfile(student) {
    setSelectedId(student.id);
    navigate('profile');
  }

  function manageStudentRecords(category) {
    if (!selectedStudent) return;

    if (modules[category]) {
      navigate(category);
    }
  }

  // ======================================
  // SAVE INDIVIDUAL ACADEMIC RECORDS
  // ======================================

  function saveAcademicRecords(records) {
    if (!selectedStudent || !modules[page]) {
      throw new Error(
        'No student or category selected.'
      );
    }

    const updatedStudents = students.map(student =>

      student.id === selectedId

        ? {
            ...student,

            academicRecords: {
              ...student.academicRecords,
              [page]: records
            }
          }

        : student

    );

    onSaveStudents(updatedStudents);
  }

  // ======================================
  // EXPORT REPORTS
  // ======================================

  function exportStudents() {
    downloadCSV('student-records.csv', [

      [
        'Student Name',
        'Student ID',
        'Birthday',
        'Course',
        'School Year'
      ],

      ...students.map(student => [
        student.name,
        student.id,
        student.birthday,
        student.course,
        student.schoolYear
      ])

    ]);
  }

  function exportAcademicRecords(category) {
    downloadCSV(`${category}-records.csv`, [

      [
        'Student Name',
        'Student ID',
        ...modules[category].columns
      ],

      ...students.flatMap(student =>

        getRecords(student, category).map(record => [

          student.name,
          student.id,
          ...record

        ])

      )

    ]);
  }

  // ======================================
  // REUSABLE STUDENT TABLE
  // ======================================

  function renderStudentTable(items, preview = false) {

    return (
      <div className="adm-table-wrapper">

        <table className="adm-table">

          <thead>

            <tr>
              <th>Student Name</th>
              <th>Student ID</th>
              <th>Course</th>
              <th>School Year</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {items.length === 0 ? (

              <tr>

                <td colSpan={5}>

                  <div className="adm-empty">

                    <Icon
                      name="users"
                      size={35}
                    />

                    <p>No student records found.</p>

                  </div>

                </td>

              </tr>

            ) : (

              items.map(student => (

                <tr key={student.id}>

                  <td>

                    <div className="adm-student-cell">

                      <div className="adm-avatar">
                        {initials(student.name)}
                      </div>

                      <strong>{student.name}</strong>

                    </div>

                  </td>

                  <td>{student.id}</td>

                  <td>{student.course}</td>

                  <td>
                    {student.schoolYear || 'Not provided'}
                  </td>

                  <td>

                    <div className="adm-actions">

                      <button
                        type="button"
                        className="adm-edit"
                        onClick={() =>
                          openStudentProfile(student)
                        }
                      >
                        View Profile
                      </button>

                      {!preview && (

                        <>

                          <button
                            type="button"
                            className="adm-edit"
                            onClick={() =>
                              openEditStudent(student)
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="adm-delete"
                            onClick={() =>
                              deleteStudent(student)
                            }
                          >
                            Delete
                          </button>

                        </>

                      )}

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
    );
  }

  // ======================================
  // ADMIN DASHBOARD
  // ======================================

  function renderDashboard() {

    return (
      <>

        {/* Premium Welcome Banner */}

        <section className="adm-welcome">

          <div>

            <span>
              ACADEMIC ADMINISTRATION
            </span>

            <h1>Welcome, Admin!</h1>

            <p>
              Manage student information and academic
              operations in one centralized workspace.
            </p>

            <button
              type="button"
              className="adm-welcome-button"
              onClick={openAddStudent}
            >

              <Icon
                name="plus"
                size={18}
              />

              Add New Student

            </button>

          </div>

          <div className="adm-welcome-icon">

            <Icon
              name="shield"
              size={120}
            />

          </div>

        </section>

        {/* Dashboard Statistics */}

        <div className="adm-stat-grid">

          <StatCard
            icon="users"
            label="Total Students"
            value={students.length}
            description="All registered students"
          />

          <StatCard
            icon="cap"
            label="Total Courses"
            value={totalCourses}
            description="Academic programs"
          />

          <StatCard
            icon="book"
            label="Academic Records"
            value={totalRecords}
            description="All assigned records"
          />

          <StatCard
            icon="wallet"
            label="Outstanding Balance"
            value={money(totalBalance)}
            description="Total unpaid recorded fees"
          />

        </div>

        {/* Dashboard Analytics */}

        <div className="adm-overview-grid">

          <CourseChart students={students} />

          <section className="adm-panel">

            <div className="adm-panel-heading">

              <div>
                <h2>Academic Overview</h2>
                <p>Records across all students</p>
              </div>

            </div>

            <div className="adm-module-list">

              {Object.entries(modules).map(
                ([key, item]) => {

                  const count = students.reduce(

                    (sum, student) =>
                      sum + getRecords(student, key).length,

                    0

                  );

                  return (

                    <button
                      type="button"
                      key={key}
                      onClick={() => navigate(key)}
                    >

                      <div className="adm-module-icon">

                        <Icon
                          name={item.icon}
                          size={18}
                        />

                      </div>

                      <span>{item.label}</span>

                      <strong>{count}</strong>

                      <Icon
                        name="arrow"
                        size={16}
                      />

                    </button>

                  );
                }
              )}

            </div>

          </section>

        </div>

        {/* Registered Students Preview */}

        <section className="adm-panel">

          <div className="adm-panel-heading">

            <div>

              <h2>Registered Students</h2>

              <p>
                Overview of student accounts
              </p>

            </div>

            <button
              type="button"
              className="adm-secondary"
              onClick={() => navigate('students')}
            >

              View All Students

              <Icon
                name="arrow"
                size={17}
              />

            </button>

          </div>

          {renderStudentTable(
            students.slice(0, 5),
            true
          )}

        </section>

      </>
    );
  }

  // ======================================
  // STUDENT RECORDS PAGE
  // ======================================

  function renderStudents() {

    return (
      <>

        {showForm && (

          <StudentForm
            key={editingStudent?.id || 'new'}
            student={editingStudent}
            students={students}
            onSave={saveStudent}
            onClose={closeStudentForm}
          />

        )}

        <section className="adm-panel">

          <div className="adm-panel-heading">

            <div>

              <h2>Student Management</h2>

              <p>
                Register, search, edit, and manage
                student records.
              </p>

            </div>

            <button
              type="button"
              className="adm-primary"
              onClick={openAddStudent}
            >

              <Icon
                name="plus"
                size={18}
              />

              Add Student

            </button>

          </div>

          {notice && (

            <p
              className="adm-success"
              role="status"
            >
              {notice}
            </p>

          )}

          {error && (

            <p
              className="adm-error"
              role="alert"
            >
              {error}
            </p>

          )}

          {/* Search and Filtering */}

          <div className="adm-toolbar">

            <div className="adm-search">

              <Icon
                name="search"
                size={19}
              />

              <input
                type="search"
                placeholder="Search students..."
                aria-label="Search students"
                value={search}
                onChange={event =>
                  setSearch(event.target.value)
                }
              />

            </div>

            <select
              aria-label="Filter by course"
              value={courseFilter}
              onChange={event =>
                setCourseFilter(event.target.value)
              }
            >

              <option value="">
                All Courses
              </option>

              {courses.map(course => (

                <option
                  key={course}
                  value={course}
                >
                  {course}
                </option>

              ))}

            </select>

            <select
              aria-label="Sort students"
              value={sort}
              onChange={event =>
                setSort(event.target.value)
              }
            >

              <option value="name">
                Sort by Name
              </option>

              <option value="id">
                Sort by Student ID
              </option>

              <option value="course">
                Sort by Course
              </option>

            </select>

          </div>

          <div className="adm-table-meta">

            <span>
              Showing {filteredStudents.length} of {students.length} students
            </span>

            <div className="adm-actions">

              <button
                type="button"
                className="adm-secondary"
                onClick={exportStudents}
              >

                <Icon
                  name="download"
                  size={16}
                />

                Export CSV

              </button>

              <button
                type="button"
                className="adm-delete"
                onClick={clearAllRecords}
                disabled={students.length === 0}
              >
                Clear All Records
              </button>

            </div>

          </div>

          {renderStudentTable(filteredStudents)}

        </section>

      </>
    );
  }

  // ======================================
  // INDIVIDUAL STUDENT PROFILE PAGE
  // ======================================

  function renderStudentProfile() {

    if (!selectedStudent) {

      return (
        <section className="adm-panel">

          <div className="adm-empty">

            <Icon
              name="user"
              size={42}
            />

            <h3>Student not found</h3>

            <p>
              Select an existing student to view
              their complete information.
            </p>

            <button
              type="button"
              className="adm-primary"
              onClick={() => navigate('students')}
            >
              Back to Student Records
            </button>

          </div>

        </section>
      );
    }

    return (

      <StudentProfile

        key={selectedStudent.id}

        student={selectedStudent}

        modules={modules}

        onBack={() =>
          navigate('students')
        }

        onEdit={() =>
          openEditStudent(selectedStudent, true)
        }

        onManage={manageStudentRecords}

      />

    );
  }

  // ======================================
  // ACADEMIC MANAGEMENT PAGES
  // ======================================

  function renderAcademicPage() {

    return (
      <>

        {selectedStudent && (

          <div className="adm-actions">

            <button
              type="button"
              className="adm-secondary"
              onClick={() =>
                openStudentProfile(selectedStudent)
              }
            >
              ← Back to Student Profile
            </button>

          </div>

        )}

        <section className="adm-panel">

          <div className="adm-panel-heading">

            <div>

              <h2>Select Student</h2>

              <p>
                Choose a student to manage their
                {' '}
                {modules[page].label.toLowerCase()}.
              </p>

            </div>

          </div>

          <select
            className="adm-student-select"
            value={selectedId}
            aria-label="Select student"
            onChange={event =>
              setSelectedId(event.target.value)
            }
          >

            <option value="">
              Choose a registered student
            </option>

            {students.map(student => (

              <option
                key={student.id}
                value={student.id}
              >

                {student.name} — {student.id}

              </option>

            ))}

          </select>

          {selectedStudent && (

            <div className="adm-selected-student">

              <div className="adm-large-avatar">
                {initials(selectedStudent.name)}
              </div>

              <div>

                <h3>{selectedStudent.name}</h3>

                <p>
                  Student ID: {selectedStudent.id}
                </p>

                <p>{selectedStudent.course}</p>

              </div>

            </div>

          )}

        </section>

        {selectedStudent ? (

          <AcademicManager

            key={`${selectedId}-${page}`}

            category={page}

            student={selectedStudent}

            onSave={saveAcademicRecords}

          />

        ) : (

          <section className="adm-panel">

            <div className="adm-empty">

              <Icon
                name={modules[page].icon}
                size={42}
              />

              <h3>No student selected</h3>

              <p>
                Select a student above to manage
                their records.
              </p>

            </div>

          </section>

        )}

      </>
    );
  }

  // ======================================
  // REPORTS AND DATA EXPORT PAGE
  // ======================================

  function renderReports() {

    return (
      <section className="adm-panel">

        <div className="adm-panel-heading">

          <div>

            <h2>Reports and Data Export</h2>

            <p>
              Download student and academic records
              in CSV format.
            </p>

          </div>

        </div>

        <div className="adm-report-grid">

          <article className="adm-report-card">

            <div className="adm-stat-icon">
              <Icon name="users" />
            </div>

            <h3>Student Master List</h3>

            <p>
              {students.length} registered students
            </p>

            <button
              type="button"
              className="adm-primary"
              onClick={exportStudents}
            >

              <Icon
                name="download"
                size={17}
              />

              Export CSV

            </button>

          </article>

          {Object.entries(modules).map(
            ([key, item]) => (

              <article
                className="adm-report-card"
                key={key}
              >

                <div className="adm-stat-icon">
                  <Icon name={item.icon} />
                </div>

                <h3>{item.label}</h3>

                <p>

                  {students.reduce(

                    (sum, student) =>
                      sum + getRecords(student, key).length,

                    0

                  )} records

                </p>

                <button
                  type="button"
                  className="adm-primary"
                  onClick={() =>
                    exportAcademicRecords(key)
                  }
                >

                  <Icon
                    name="download"
                    size={17}
                  />

                  Export CSV

                </button>

              </article>

            )
          )}

        </div>

      </section>
    );
  }

  // ======================================
  // MAIN APPLICATION LAYOUT
  // ======================================

  return (

    <div
      className={
        `adm-shell${collapsed ? ' adm-collapsed' : ''}`
      }
    >

      {/* ADMINISTRATOR SIDEBAR */}

      <aside
        className="adm-sidebar"
        id="admin-sidebar"
      >

        <div className="adm-brand">

          <div className="adm-logo">

            <Icon
              name="shield"
              size={26}
            />

          </div>

          <div className="adm-brand-text">

            <h2>AdminPortal</h2>

            <p>Academic Management</p>

          </div>

        </div>

        <span className="adm-menu-label">
          MANAGEMENT
        </span>

        {/* Sidebar Navigation */}

        <nav className="adm-navigation">

          {navigation.map(item => {

            const isActive =
              page === item.id ||
              (
                page === 'profile' &&
                item.id === 'students'
              );

            return (

              <button
                type="button"
                key={item.id}
                title={item.label}
                aria-label={item.label}
                aria-current={
                  isActive ? 'page' : undefined
                }
                className={
                  isActive ? 'adm-active' : ''
                }
                onClick={() =>
                  navigate(item.id)
                }
              >

                <Icon name={item.icon} />

                <span>{item.label}</span>

              </button>

            );
          })}

        </nav>

        {/* Administrator Account */}

        <div className="adm-sidebar-bottom">

          <div className="adm-profile">

            <div className="adm-avatar">
              AD
            </div>

            <div className="adm-profile-text">

              <strong>Administrator</strong>

              <p>Admin Account</p>

            </div>

          </div>

          <button
            type="button"
            className="adm-logout"
            title="Logout"
            aria-label="Logout"
            onClick={onBackHome}
          >

            <Icon
              name="logout"
              size={19}
            />

            <span>Logout</span>

          </button>

        </div>

      </aside>

      {/* MAIN ADMINISTRATOR WORKSPACE */}

      <main className="adm-main">

        {/* TOP NAVIGATION BAR */}

        <header className="adm-topbar">

          <div className="adm-topbar-left">

            <button
              type="button"
              className="adm-toggle"
              title={
                collapsed
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
              }
              aria-label={
                collapsed
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
              }
              aria-expanded={!collapsed}
              aria-controls="admin-sidebar"
              onClick={() =>
                setCollapsed(previous => !previous)
              }
            >

              <Icon
                name={
                  collapsed
                    ? 'expand'
                    : 'collapse'
                }
              />

            </button>

            <div>

              <h2>

                {page === 'dashboard'
                  ? 'Admin Dashboard'
                  : pageTitle}

              </h2>

              <p>
                Administration / {pageTitle}
              </p>

            </div>

          </div>

          <div className="adm-profile adm-top-profile">

            <div className="adm-avatar">
              AD
            </div>

            <div>

              <strong>Administrator</strong>

              <p>Admin</p>

            </div>

          </div>

        </header>

        {/* DYNAMIC PAGE CONTENT */}

        <div className="adm-content">

          {page === 'dashboard' &&
            renderDashboard()}

          {page === 'students' &&
            renderStudents()}

          {page === 'profile' &&
            renderStudentProfile()}

          {modules[page] &&
            renderAcademicPage()}

          {page === 'reports' &&
            renderReports()}

          {/* Footer */}

          <footer className="adm-footer">

            Student Information Management System

            {' | '}

            Holy Cross of Davao College

          </footer>

        </div>

      </main>

    </div>

  );
}

export default AdminPortal;
