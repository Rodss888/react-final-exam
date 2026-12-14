
import { useState } from 'react';
import './App.css';

// Student table component using props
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
                className="delete-btn"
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

// Main application component
function App() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState('');
  const [students, setStudents] = useState([]);

  // Add student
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

    const newStudent = {
      name: name.trim(),
      id: studentId.trim(),
      course: course.trim()
    };

    setStudents([...students, newStudent]);

    setName('');
    setStudentId('');
    setCourse('');
  }

  // Delete individual student
  function deleteStudent(id) {
    if (window.confirm('Delete this student record?')) {
      setStudents(students.filter(student => student.id !== id));
    }
  }

  // Clear all student records
  function clearAllStudents() {
    if (window.confirm('Are you sure you want to clear all records?')) {
      setStudents([]);
    }
  }

  return (
    <div className="container">
      <h1>Student Information System</h1>
      <p>CpE Appraisal Final Examination</p>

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

      <h2>Student Records</h2>
      <p>Total Students: {students.length}</p>

      <button
        className="clear-btn"
        onClick={clearAllStudents}
        disabled={students.length === 0}
      >
        Clear All Records
      </button>

      <StudentTable
        students={students}
        onDelete={deleteStudent}
      />
    </div>
  );
}

export default App;
