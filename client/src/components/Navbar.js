import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-bot">BOT</span>
          <span className="logo-league">LEAGUE</span>
          <span className="logo-bolt">⚡</span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link>
          <Link to="/programs" onClick={() => setMenuOpen(false)}>Programs</Link>
          <Link to="/community" onClick={() => setMenuOpen(false)}>Community</Link>
          <Link to="/ranks" onClick={() => setMenuOpen(false)}>Ranks</Link>
        </div>

        <div className="nav-actions">
          <button className="btn-login" onClick={() => navigate('/login')}>LOGIN</button>
          <button className="btn-register" onClick={() => navigate('/register')}>REGISTER NOW</button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
