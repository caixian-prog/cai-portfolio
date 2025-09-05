import React from 'react';
import Carousel from './Carousel';

const carouselImages = [
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1931&auto=format&fit=crop',
];

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-brand-dark relative overflow-hidden">
       <Carousel images={carouselImages} />
       <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_5%,transparent_100%)]"></div>
       <div className="z-10 relative">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-brand-light mb-4 drop-shadow-lg">
          John Doe
        </h1>
        <p className="text-xl md:text-2xl text-brand-gold mb-8 max-w-3xl mx-auto drop-shadow-md">
          Full-Stack Developer & Hybrid App Specialist
        </p>
        <p className="text-lg text-brand-gray max-w-2xl mx-auto mb-10 drop-shadow-md">
          Crafting seamless digital experiences from server to screen, with a passion for elegant code and intuitive design.
        </p>
        <a 
          href="#projects" 
          className="bg-brand-gold text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;
