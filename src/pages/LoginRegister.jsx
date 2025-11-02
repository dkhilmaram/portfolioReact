import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginRegister.css'; // we’ll create this CSS

export default function LoginRegister({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || (!isLogin && !name)) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (isLogin) {
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin();
        navigate('/home');
      } else {
        setError('Email ou mot de passe incorrect');
      }
    } else {
      if (users.find(u => u.email === email)) {
        setError('Utilisateur déjà existant');
        return;
      }
      users.push({ name, email, password });
      localStorage.setItem('users', JSON.stringify(users));

      // Auto-login after registration
      onLogin();
      navigate('/home');
    }
  };

  return (
    <div className="login-card">
      <h2>{isLogin ? 'Connexion' : 'Inscription'}</h2>

      <form onSubmit={handleSubmit} className="login-form">
        {!isLogin && (
          <label>
            Nom complet
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom"
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre email"
          />
        </label>

        <label>
          Mot de passe
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Votre mot de passe"
          />
        </label>

        {error && <div className="error-msg">{error}</div>}

        <button type="submit" className="btn">{isLogin ? 'Se connecter' : 'S’inscrire'}</button>
      </form>

      {isLogin ? (
        <p className="switch-text">
          Pas de compte ?{' '}
          <button onClick={() => { setIsLogin(false); setError(''); setEmail(''); setPassword(''); }} className="btn-switch">
            S’inscrire
          </button>
        </p>
      ) : (
        <p className="switch-text">
          Déjà un compte ?{' '}
          <button onClick={() => { setIsLogin(true); setError(''); setEmail(''); setPassword(''); setName(''); }} className="btn-switch">
            Se connecter
          </button>
        </p>
      )}
    </div>
  );
}
