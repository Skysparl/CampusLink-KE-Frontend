import { Link, Route, Routes } from 'react-router-dom'
import Discover from './Discover'
import Communities from './Communities'
import Opportunities from './Opportunities'
import DMs from './DMs'

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>CampusLink KE</h2>

        <div className="nav-links">
          <Link to="/">Discover</Link>
          <Link to="/communities">Communities</Link>
          <Link to="/opportunities">Opportunities</Link>
          <Link to="/dms">DMs</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Discover />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/dms" element={<DMs />} />
      </Routes>
    </>
  )
}

export default App