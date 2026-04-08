import React, { useState } from 'react'
import './StudentManager.css'

const StudentManager = () => {
  // Initial students array with 5 objects containing id, name, course
  const initialStudents = [
    { id: 101, name: 'Amit Agarwal', course: 'CSE' },
    { id: 102, name: 'Priya Sharma', course: 'AI&ML' },
    { id: 103, name: 'Rahul Kumar', course: 'ECE' },
    { id: 104, name: 'Neha Patel', course: 'IT' },
    { id: 105, name: 'Vikram Reddy', course: 'AI&DS' },
  ]

  // useState to store students array
  const [students, setStudents] = useState(initialStudents)

  // useState to store newStudent object with fields id, name, course
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' })

  // Handle input changes using onChange events to update newStudent object
  const handleChange = (e) => {
    const { name, value } = e.target
    setNewStudent((prev) => ({
      ...prev,
      [name]: name === 'id' ? value : value,
    }))
  }

  // Add student: add newStudent object to students array and clear inputs
  const handleAddStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert('Please fill in all fields')
      return
    }

    // Check for duplicate ID
    if (students.some((s) => s.id === Number(newStudent.id))) {
      alert('Student with this ID already exists!')
      return
    }

    setStudents([...students, { ...newStudent, id: Number(newStudent.id) }])
    // Clear input fields after adding
    setNewStudent({ id: '', name: '', course: '' })
  }

  // Delete student: remove the record from students array using setStudents
  const handleDeleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id))
  }

  // Function to get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
  }

  return (
    <div className="student-manager">
      {/* Header */}
      <div className="sm-header">
        <h1>📚 Student Manager</h1>
        <span className="react-badge">⚛ React + useState</span>
        <p>Manage student records with React State (useState Hook)</p>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-chip">
          <div className="stat-icon blue">👥</div>
          <div className="stat-info">
            <div className="stat-number">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>
        <div className="stat-chip">
          <div className="stat-icon green">📘</div>
          <div className="stat-info">
            <div className="stat-number">
              {[...new Set(students.map((s) => s.course))].length}
            </div>
            <div className="stat-label">Unique Courses</div>
          </div>
        </div>
        <div className="stat-chip">
          <div className="stat-icon orange">⚡</div>
          <div className="stat-info">
            <div className="stat-number">useState</div>
            <div className="stat-label">State Hook</div>
          </div>
        </div>
      </div>

      {/* Add Student Form */}
      <div className="form-card">
        <h2>
          <span className="icon">➕</span> Add New Student
        </h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="id">Student ID</label>
            <input
              type="number"
              id="id"
              name="id"
              placeholder="e.g. 106"
              value={newStudent.id}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="name">Student Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Ravi Kumar"
              value={newStudent.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="course">Course</label>
            <input
              type="text"
              id="course"
              name="course"
              placeholder="e.g. CSE"
              value={newStudent.course}
              onChange={handleChange}
            />
          </div>
          <button className="btn-add" onClick={handleAddStudent}>
            + Add Student
          </button>
        </div>
      </div>

      {/* Student Table */}
      <div className="table-card">
        <div className="table-header">
          <h2>
            📋 Student Records{' '}
            <span className="count-badge">{students.length} students</span>
          </h2>
        </div>

        {/* If list is empty, display message */}
        {students.length === 0 ? (
          <div className="empty-message">No students available</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Course</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td className="id-cell">{student.id}</td>
                  <td>
                    <span className={`student-avatar avatar-${(index % 7) + 1}`}>
                      {getInitials(student.name)}
                    </span>
                    <span className="student-name">{student.name}</span>
                  </td>
                  <td>
                    <span className="course-tag">{student.course}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteStudent(student.id)}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer */}
      <div className="sm-footer">
        Built with ⚛ React 18 &nbsp;|&nbsp; useState Hook &nbsp;|&nbsp; FSAD
        Skill 10
      </div>
    </div>
  )
}

export default StudentManager
