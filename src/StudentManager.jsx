
import { useState } from 'react';

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return <p>No student records found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Student ID</th>
          <th>Course</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map(student => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.id}</td>
            <td>{student.course}</td>
            <td>
              <button
                className="rm-delete"
                onClick={() => onDelete(student.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StudentManager() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState('');
  const [students, setStudents] = useState([]);

  function addStudent(event) {
    event.preventDefault();

    if (!name.trim() || !studentId.trim() || !course.trim()) {
      alert('All fields are required.');
      return;
    }

    if (students.some(student => student.id === studentId.trim())) {
      alert('Student ID already exists.');
      return;
    }

    setStudents([
      ...students,
      {
        name: name.trim(),
        id: studentId.trim(),
        course: course.trim()
      }
    ]);

    setName('');
    setStudentId('');
    setCourse('');
  }

  function deleteStudent(id) {
    if (window.confirm('Delete this student record?')) {
      setStudents(students.filter(student => student.id !== id));
    }
  }

  function clearAllStudents() {
    if (window.confirm('Clear all student records?')) {
      setStudents([]);
    }
  }

  return (
    <div className="rm-manager">
      <header className="rm-header">
        <h1>Student Information Management</h1>
        <p>Rodney Monasque | BS Computer Engineering</p>
      </header>

      <section className="rm-panel">
        <h2>Add Student</h2>

        <form onSubmit={addStudent}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={event => setName(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={event => setStudentId(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={event => setCourse(event.target.value)}
            required
          />

          <button type="submit">Add Student</button>
        </form>
      </section>

      <section className="rm-panel">
        <h2>Student Records</h2>

        <p>Total Students: {students.length}</p>

        <button
          className="rm-clear"
          onClick={clearAllStudents}
          disabled={students.length === 0}
        >
          Clear All Records
        </button>

        <div className="rm-table-wrapper">
          <StudentTable
            students={students}
            onDelete={deleteStudent}
          />
        </div>
      </section>
    </div>
  );
}

export default StudentManager;
