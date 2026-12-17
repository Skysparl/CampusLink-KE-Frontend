
import { useState } from 'react'
import './App.css'
import studentsData from './data/students.json'

function Discover() {
  const [search, setSearch] = useState('')
  const [profile, setProfile] = useState(null)

  const students = studentsData

  return (
    <div className="discover-page">
      <h1>Discover</h1>
      <p>Find students and connect with your campus community.</p>

      <input
        type="search"
        placeholder="Search for students..."
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="students-list">
        {students
          .filter((student) =>
            student.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((student) => (
            <div className="student-card" key={student.id}>
              <img
                src={student.image}
                alt={student.name}
                className="student-photo"
              />

              <h2>{student.name}</h2>
              <p>Course: {student.course}</p>
              <p>Interests: {student.interests}</p>

              <button
                type="button"
                onClick={() => setProfile(student)}
              >
                View Profile
              </button>
            </div>
          ))}
      </div>

      {students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
      ).length === 0 && (
        <div>
          <p>No students found.</p>
          <button type="button" onClick={() => setSearch('')}>
            Clear Search
          </button>
        </div>
      )}

      {profile && (
        <div className="student-card">
          <h2>Student Profile</h2>
          <h2>{profile.name}</h2>
          <p>Course: {profile.course}</p>
          <p>Interests: {profile.interests}</p>

          <button type="button" onClick={() => setProfile(null)}>
            Close Profile
          </button>
        </div>
      )}
    </div>
  )
}

export default Discover
