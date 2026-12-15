
import { useState } from 'react'
import './App.css'

function Discover() {
  const [search, setSearch] = useState('')
  const [profile, setProfile] = useState(null)

  const students = [
    {
      name: 'Amina Hassan',
      course: 'Software Engineering',
      interests: 'Coding, Technology',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      name: 'Mumbua Mbithi',
      course: 'Information Technology',
      interests: 'Design, Reading',
      image: 'https://i.pravatar.cc/150?img=44'
    },
    {
      name: 'Elvis Kimani',
      course: 'Software Engineering',
      interests: 'Programming, Music',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      name: 'Otieno Rolex',
      course: 'Data Science',
      interests: 'Technology, Sports',
      image: 'https://i.pravatar.cc/150?img=13'
    },
    {
      name: 'Nacima Muhidin',
      course: 'Software Engineering',
      interests: 'Coding, Design',
      image: 'https://i.pravatar.cc/150?img=32'
    }
  ]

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
            <div className="student-card" key={student.name}>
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
