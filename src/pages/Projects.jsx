import React from 'react';
import '../styles/Projects.css';
import projectsData from '../data/projects'; // <-- import your projects data

export default function Projects() {
  return (
    <div className="projects-container">
      <h2>Mes projets</h2>
      <p>
        Tous mes projets hébergés sur GitHub : portfolios, applications et travaux réalisés pendant mes études et projets personnels.
      </p>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <div className="small">{project.short}</div>
            <p>{project.description}</p>

            <h4>Technologies utilisées :</h4>
            <ul>
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="project-links">
              <a href={project.links.demo} target="_blank" rel="noreferrer" className="btn">
                Voir démo
              </a>
              <a href={project.links.repo} target="_blank" rel="noreferrer" className="btn">
                Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
