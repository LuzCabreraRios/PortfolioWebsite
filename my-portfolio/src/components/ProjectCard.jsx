import React from 'react';

export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      {/* Media Section: Support for both videos and images */}
      <div className="media-container">
        {project.mediaType === 'video' ? (
          <video src={project.mediaUrl} controls muted className="project-media" />
        ) : (
          <img src={project.mediaUrl} alt={project.title} className="project-media" />
        )}
      </div>

      {/* Content Section */}
      <div className="card-body">
        <span className="category-badge">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {/* Technical Tags */}
        <div className="tags-container">
          {project.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        {/* Conditional Link Rendering */}
        <div className="card-actions">
          {project.link ? (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              View Project
            </a>
          ) : (
            <span className="btn btn-disabled">Internal / Proprietary</span>
          )}
        </div>
      </div>
    </div>
  );
}