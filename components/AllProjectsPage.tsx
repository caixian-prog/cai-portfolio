import React, { useEffect } from 'react';
import { allProjects, projectCategories } from '../data/projects';
import type { Project } from '../types';
import ProjectCard from './ProjectCard';

const AllProjectsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categorizedProjects: { [key: string]: Project[] } = {};
  
  projectCategories.forEach(category => {
    const projectsInCategory = allProjects.filter(p => p.tags.includes(category));
    if (projectsInCategory.length > 0) {
      categorizedProjects[category] = projectsInCategory;
    }
  });

  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-32">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-serif font-bold text-brand-gold mb-4">
            All Projects
          </h1>
          <p className="text-lg text-brand-gray max-w-3xl mx-auto">
            A comprehensive collection of my work, showcasing my skills across various technologies.
          </p>
        </div>

        <div className="space-y-16">
          {Object.entries(categorizedProjects).map(([category, projects]) => (
            <section key={category} className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <h2 className="text-3xl font-semibold text-brand-gold mb-8 border-b-2 border-brand-gold/20 pb-2">
                {category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                  <ProjectCard key={`${category}-${index}`} project={project} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProjectsPage;
