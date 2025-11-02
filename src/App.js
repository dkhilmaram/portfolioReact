import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './styles/App.css';

// 🧱 Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// 📄 Pages
import Login from './pages/LoginRegister';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const stored = localStorage.getItem('isLoggedIn');
    return stored === 'true';
  });

  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    return stored === 'true';
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn ? 'true' : 'false');
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode ? 'true' : 'false');
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div className={`app-root ${darkMode ? 'dark' : 'light'}`}>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="container">
        <Routes>
          {/* Login route */}
          <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />

          {/* Protected routes */}
          <Route path="/" element={<ProtectedRoute isAllowed={isLoggedIn}><Home /></ProtectedRoute>} />
          <Route path="/home" element={<ProtectedRoute isAllowed={isLoggedIn}><Home /></ProtectedRoute>} />
          <Route path="/projects" element={<ProtectedRoute isAllowed={isLoggedIn}><Projects /></ProtectedRoute>} />
          <Route path="/contact" element={<ProtectedRoute isAllowed={isLoggedIn}><Contact /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
