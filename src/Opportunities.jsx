
import { useState } from 'react'
import './Opportunities.css'

function Opportunities() {
  const [applied, setApplied] = useState([])

  const opportunities = [
    {
      name: 'Software Development Internship',
      course: 'Software Engineering',
      description: 'Learn how to build websites and applications.',
      category: 'Internship'
    },
    {
      name: 'IT Support Internship',
      course: 'Information Technology',
      description: 'Learn computer and network skills.',
      category: 'Internship'
    },
    {
      name: 'Data Science Training',
      course: 'Data Science',
      description: 'Learn about data and technology.',
      category: 'Training'
    }
  ]

  return (
    <div className="opportunities-page">
      <h1>Opportunities</h1>

      <p>Find opportunities related to your course.</p>

      <div className="opportunities-list">
        {opportunities.map((opportunity) => (
          <div className="opportunity-card" key={opportunity.name}>
            <h2>{opportunity.name}</h2>
            <p>Course: {opportunity.course}</p>
            <p>{opportunity.description}</p>
            <p>Category: {opportunity.category}</p>

            <button
              type="button"
              onClick={() => setApplied([...applied, opportunity.name])}
            >
              {applied.includes(opportunity.name) ? 'Applied' : 'Apply Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Opportunities
