
import { useState } from 'react'
import './DMs.css'

function DMs() {
  const [student, setStudent] = useState('Amina Hassan')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  const students = [
    'Amina Hassan',
    'Mumbua Mbithi',
    'Elvis Kimani',
    'Otieno Rolex',
    'Nacima Muhidin'
  ]

  return (
    <div className="dms-page">
      <h1>Direct Messages</h1>
      <p>Chat with other students.</p>

      <div className="dms-content">
        <div className="student-list">
          <h2>Students</h2>

          {students.map((name) => (
            <button
              type="button"
              key={name}
              onClick={() => setStudent(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="chat-box">
          <h2>Chat with {student}</h2>

          <div className="messages">
            {messages
              .filter((msg) => msg.student === student)
              .map((msg, index) => (
                <p key={index}>{msg.text}</p>
              ))}
          </div>

          <input
            type="text"
            placeholder="Write a message..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />

          <button
            type="button"
            onClick={() => {
              if (message.trim() !== '') {
                setMessages([...messages, { student: student, text: message }])
                setMessage('')
              }
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default DMs
