
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu if the route changes (pathname or hash)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { href: '#home', text: 'Home' },
    { href: '#about', text: 'About' },
    { href: '#skills', text: 'Skills' },
    { href: '#projects', text: 'Projects' },
    { href: '#contact', text: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-light-dark/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/#home" className="block">
              <img 
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
                alt="John Doe" 
                className="h-12 w-12 rounded-full object-cover border-2 border-brand-gold/50 hover:border-brand-gold transition-all duration-300"
              />
            </Link>
          </div>
          <div className="hidden md:block">
            <nav className="flex items-center space-x-4">
              {navLinks.map(link => (
                <Link 
                  key={link.href} 
                  to={`/${link.href}`}
                  className="text-brand-gray hover:text-brand-gold transition-colors duration-300 px-4 py-2 text-sm font-medium"
                >
                  {link.text}
                </Link>
              ))}
            </nav>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-gray hover:text-brand-gold focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-brand-light-dark">
          <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map(link => (
              <Link 
                key={link.href} 
                to={`/${link.href}`}
                className="text-brand-gray hover:text-brand-gold block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.text}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;