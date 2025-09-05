
import React from 'react';
import type { Skill } from '../types';
import AnimatedSection from './AnimatedSection';

// SVG Icon components
const ReactIcon = () => <svg viewBox="0 0 119 105" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8"><ellipse cx="59.5" cy="52.5" rx="59.5" ry="19.5" stroke="currentColor" strokeWidth="5"></ellipse><ellipse cx="59.5" cy="52.5" rx="59.5" ry="19.5" transform="rotate(60 59.5 52.5)" stroke="currentColor" strokeWidth="5"></ellipse><ellipse cx="59.5" cy="52.5" rx="59.5" ry="19.5" transform="rotate(120 59.5 52.5)" stroke="currentColor" strokeWidth="5"></ellipse><circle cx="59.5" cy="52.5" r="7.5" fill="currentColor"></circle></svg>;
const NodeIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8"><path d="M12.15,1.07c-2.3,0-4.3,1.3-5.3,3.3l3.6,2.3c0.5-0.6,1.2-1,2-1c1.3,0,2.3,1.1,2.3,2.4s-1,2.4-2.3,2.4c-0.8,0-1.5-0.4-2-1 l-3.6,2.3c1,2,3,3.3,5.3,3.3s4.3-1.3,5.3-3.3l-3.6-2.3c-0.5,0.6-1.2,1-2,1c-1.3,0-2.3-1.1-2.3-2.4s1-2.4,2.3-2.4c0.8,0,1.5,0.4,2,1 l3.6-2.3C16.45,2.37,14.45,1.07,12.15,1.07z M12.15,10.67c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S13.25,10.67,12.15,10.67z M9.15,12.27 c0,2.2,3,4,3,4s3-1.8,3-4c0-1.7-1.3-3-3-3S9.15,10.57,9.15,12.27z M12.15,14.37c-0.6,0-1-0.4-1-1c0-0.6,0.4-1,1-1s1,0.4,1,1 C13.15,13.97,12.75,14.37,12.15,14.37z"></path></svg>;
const DatabaseIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path><path d="M12 4c-3.86 0-7 2.69-7 6s3.14 6 7 6 7-2.69 7-6-3.14-6-7-6zm0 10c-2.76 0-5-1.79-5-4s2.24-4 5-4 5 1.79 5 4-2.24 4-5 4z"></path></svg>;
const MobileIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8"><path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm-5 20c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3-4H9V5h6v12z"></path></svg>;


const skillsData: { category: string; skills: Skill[] }[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: <ReactIcon /> },
      { name: 'TypeScript', icon: <span className="text-2xl font-bold">TS</span> },
      { name: 'Tailwind CSS', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12.001,4.529c-0.45,0-0.886,0.179-1.207,0.499L-0.007,15.827c-0.254,0.254-0.398,0.597-0.398,0.953 c0,0.356,0.145,0.699,0.398,0.953l2.21,2.21c0.254,0.254,0.597,0.398,0.953,0.398s0.699-0.145,0.953-0.398l8.803-8.802l8.802,8.802 c0.254,0.254,0.597,0.398,0.953,0.398s0.699-0.145,0.953-0.398l2.21-2.21c0.254-0.254,0.398-0.597,0.398-0.953 c0-0.356-0.145-0.699-0.398-0.953L13.208,4.999C12.887,4.679,12.451,4.529,12.001,4.529z"></path></svg> },
      { name: 'Next.js', icon: <span className="text-xl font-bold">N</span> },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: <NodeIcon /> },
      { name: 'Express', icon: <span className="text-2xl font-bold">Ex</span> },
      { name: 'Python', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,6A2,2 0 0,1 13,8A2,2 0 0,1 11,10H9V11A2,2 0 0,1 7,13A2,2 0 0,1 9,15V16A2,2 0 0,1 7,18H6V16A2,2 0 0,1 8,14A2,2 0 0,1 10,12V11A2,2 0 0,1 12,9H13A2,2 0 0,1 15,11V18H17V16A2,2 0 0,0 15,14V11A4,4 0 0,0 11,7V6M8,8A1,1 0 0,1 9,7A1,1 0 0,1 10,8A1,1 0 0,1 9,9A1,1 0 0,1 8,8M15,12A1,1 0 0,1 16,11A1,1 0 0,1 17,12A1,1 0 0,1 16,13A1,1 0 0,1 15,12Z"></path></svg> },
      { name: 'Django', icon: <span className="text-2xl font-bold">Dj</span> },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: <DatabaseIcon /> },
      { name: 'MongoDB', icon: <DatabaseIcon /> },
      { name: 'Redis', icon: <DatabaseIcon /> },
      { name: 'Firebase', icon: <DatabaseIcon /> },
    ],
  },
  {
    category: 'Hybrid Apps',
    skills: [
      { name: 'React Native', icon: <MobileIcon /> },
      { name: 'Flutter', icon: <MobileIcon /> },
      { name: 'Swift/Kotlin', icon: <MobileIcon /> },
      { name: 'Ionic', icon: <MobileIcon /> },
    ],
  },
];

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="flex items-center space-x-4 bg-brand-light-dark p-4 rounded-lg border border-brand-gold/20 hover:border-brand-gold/60 transition-colors duration-300">
    <div className="text-brand-gold">{skill.icon}</div>
    <span className="text-brand-light font-medium">{skill.name}</span>
  </div>
);

const Skills: React.FC = () => {
  return (
    <AnimatedSection id="skills" className="bg-brand-dark">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-brand-gold mb-4">Core Competencies</h2>
        <p className="text-lg text-brand-gray max-w-3xl mx-auto">A versatile skill set to build robust and beautiful applications on any platform.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillsData.map((category) => (
          <div key={category.category} className="bg-brand-dark p-6 rounded-xl border border-brand-light-dark/50 flex flex-col space-y-4">
            <h3 className="text-2xl font-semibold text-brand-gold mb-4 text-center">{category.category}</h3>
            <div className="space-y-4">
              {category.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Skills;
