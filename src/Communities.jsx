
import { useState } from 'react'
import './Communities.css'

function Communities() {
  const [joined, setJoined] = useState([])

  return (
    <div className="communities-page">
      <h1>Communities</h1>
      <p>Find a community and meet other students.</p>

      <div className="community-card">
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600" alt="Students using laptops" />
        <h2>Programming Club</h2>
        <p>For students interested in coding and technology.</p>
        <p>Coding • Technology • Learning</p>
        <button onClick={() => setJoined([...joined, 'Programming Club'])}>
          {joined.includes('Programming Club') ? 'Joined' : 'Join Community'}
        </button>
      </div>

      <div className="community-card">
        <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600" alt="Creative workspace" />
        <h2>Design Club</h2>
        <p>For students interested in graphic design and creativity.</p>
        <p>Design • Art • Creativity</p>
        <button onClick={() => setJoined([...joined, 'Design Club'])}>
          {joined.includes('Design Club') ? 'Joined' : 'Join Community'}
        </button>
      </div>

      <div className="community-card">
        <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600" alt="Students running on a track" />
        <h2>Sports Club</h2>
        <p>For students interested in sports and fitness activities.</p>
        <p>Sports • Teamwork • Fitness</p>
        <button onClick={() => setJoined([...joined, 'Sports Club'])}>
          {joined.includes('Sports Club') ? 'Joined' : 'Join Community'}
        </button>
      </div>
    </div>
  )
}

export default Communities
