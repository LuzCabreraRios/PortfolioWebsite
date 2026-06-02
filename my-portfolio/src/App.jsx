import React from 'react';
import { projects } from './data/projects';
import ProjectCard from './components/ProjectCard';

export default function App() {
  return (
    <div className="app-container">
      <header className="hero-section">
        <h1>Technical Portfolio</h1>
        <p>Bridging the gap between software automation, deep infrastructure, and physical hardware.</p>
      </header>

      <main className="portfolio-grid-container">
        <h2>Featured Experience</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
    </div>
  );
}