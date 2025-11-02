import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar({ isLoggedIn, onLogout, darkMode, setDarkMode }) {
  return (
    <nav className="nav">
      <div className="brand">
        <strong>Maram</strong>
      </div>

      <div className="links">
        {isLoggedIn && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
            <button className="btn" onClick={onLogout}>Logout</button>
          </>
        )}

        <button
          className="btn toggle-theme"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '🌙' : '🌞'}
        </button>
      </div>
    </nav>
  );
}
