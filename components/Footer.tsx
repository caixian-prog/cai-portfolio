
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-light-dark py-6">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center text-brand-gray text-sm">
        <p>&copy; {currentYear} John Doe. All Rights Reserved.</p>
        <p className="mt-1">Designed & Built with Passion.</p>
      </div>
    </footer>
  );
};

export default Footer;
