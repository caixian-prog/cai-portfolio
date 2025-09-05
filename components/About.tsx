
import React from 'react';
import AnimatedSection from './AnimatedSection';

const About: React.FC = () => {
  return (
    <AnimatedSection id="about" className="bg-brand-light-dark">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="relative w-full max-w-sm mx-auto aspect-square rounded-full overflow-hidden border-4 border-brand-gold/50 shadow-2xl">
            <img 
              src="https://picsum.photos/id/237/500/500" 
              alt="John Doe" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-3 text-center md:text-left">
          <h2 className="text-4xl font-serif font-bold text-brand-gold mb-6">About Me</h2>
          <p className="text-brand-gray text-lg mb-4 leading-relaxed">
            I'm a passionate Full-Stack Developer with a knack for building robust, scalable web applications and intuitive user interfaces. My expertise spans across the entire development lifecycle, from conceptualization and backend architecture to frontend implementation and deployment.
          </p>
          <p className="text-brand-gray text-lg mb-4 leading-relaxed">
            Beyond the web, I specialize in creating high-performance hybrid mobile applications using modern frameworks like React Native and Flutter. I believe in writing clean, maintainable code and am always eager to learn new technologies to push the boundaries of what's possible.
          </p>
          <p className="text-brand-gray text-lg leading-relaxed">
            When I'm not coding, you can find me exploring new coffee shops, contributing to open-source projects, or planning my next hiking trip.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
