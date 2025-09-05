import React from 'react';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="bg-brand-light-dark rounded-lg overflow-hidden group border border-transparent hover:border-brand-gold/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-2xl hover:shadow-brand-gold/10">
      <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-brand-gold mb-2">{project.title}</h3>
        <p className="text-brand-gray mb-4 text-sm">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="bg-brand-dark text-brand-gold text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
          ))}
        </div>
        <div className="flex space-x-4 mt-auto">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-brand-light hover:text-brand-gold transition-colors duration-300">Live Demo</a>}
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-brand-light hover:text-brand-gold transition-colors duration-300">Source Code</a>}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
