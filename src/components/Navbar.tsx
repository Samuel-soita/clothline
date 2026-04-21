import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo">
        <span className="logo-text">SAMMIZ</span>
        <span className="logo-subtext">CLOTHELINE</span>
      </div>
      <div className="navbar-links">
        <a href="#gallery">Collection</a>
        <a href="#about">Our Story</a>
        <button className="contact-btn">Get in Touch</button>
      </div>
    </nav>
  );
};

export default Navbar;
