import React from 'react';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home-container">
      
      <section className="profile-section card">
        <img
          src="/assets/maram.jpg"
          alt="Maram Dkhil"
          className="profile-image"
        />
        <div className="profile-info">
          <h1>Maram Dkhil</h1>
          <div className="small">Étudiante ISGB</div>
          <p className="small">
            Compétences : React, useState, React Router, props, event handling
          </p>
        </div>
      </section>

      <section className="about-section card">
        <h2>À propos</h2>
        <p>
          Bienvenue sur mon portfolio 🌟. Vous y trouverez mes projets hébergés sur GitHub, un
          formulaire de contact et des liens vers mes réseaux sociaux. Explorez et découvrez mes compétences en développement web !
        </p>
      </section>
      
    </div>
  );
}
