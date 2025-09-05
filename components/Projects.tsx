
import React from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/projects';
import AnimatedSection from './AnimatedSection';
import ProjectCard from './ProjectCard';


const Projects: React.FC = () => {
  return (
    <AnimatedSection id="projects" className="bg-brand-light-dark">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-brand-gold mb-4">Featured Work</h2>
        <p className="text-lg text-brand-gray max-w-3xl mx-auto">A selection of projects that showcase my passion for creating meaningful digital solutions.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
      <div className="text-center mt-16">
        <Link
          to="/projects"
          className="inline-block bg-transparent border-2 border-brand-gold text-brand-gold font-bold py-3 px-8 rounded-full hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 transform hover:scale-105"
        >
          Show All Projects
        </Link>
      </div>
    </AnimatedSection>
  );
};

export default Projects;
