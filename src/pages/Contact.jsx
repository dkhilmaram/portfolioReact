import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import '../styles/Contact.css';

// Import social icons from react-icons
import { FaGithub, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setError('Veuillez remplir tous les champs.');
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      message: message,
      to_email: 'maram.dkhil@isgb.ucar.tn',
    };

    emailjs
      .send('service_m', 'template_7vrqfvp', templateParams, 'G8o1t4EUykI2pHvwo')
      .then(
        () => {
          setSent(true);
          setError('');
          setName('');
          setEmail('');
          setMessage('');
        },
        (err) => {
          console.error('EmailJS error:', err.text || err);
          setError("Échec de l'envoi du message. Vérifiez la console ou réessayez plus tard.");
        }
      );
  };

  return (
    <div className="contact-card">
      <h2>Contactez-moi</h2>

      {sent && <div className="success-msg">✅ Message envoyé avec succès !</div>}
      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Nom
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
          />
        </label>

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
          Message
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            placeholder="Votre message"
          ></textarea>
        </label>

        <button className="btn" type="submit">Envoyer</button>
      </form>

      <ul className="social-links">
        <li>
          <a href="mailto:maram.dkhil@isgb.ucar.tn" target="_blank" rel="noreferrer">
            <FaEnvelope size={24} />
          </a>
        </li>
        <li>
          <a href="https://github.com/dkhilmaram" target="_blank" rel="noreferrer">
            <FaGithub size={24} />
          </a>
        </li>
        <li>
          <a href="https://www.facebook.com/maramdkhil" target="_blank" rel="noreferrer">
            <FaFacebook size={24} />
          </a>
        </li>
        <li>
          <a href="https://twitter.com/maramdkhil1" target="_blank" rel="noreferrer">
            <FaTwitter size={24} />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/maramdkhil" target="_blank" rel="noreferrer">
            <FaInstagram size={24} />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/maram-dkhil" target="_blank" rel="noreferrer">
            <FaLinkedin size={24} />
          </a>
        </li>
      </ul>
    </div>
  );
}
