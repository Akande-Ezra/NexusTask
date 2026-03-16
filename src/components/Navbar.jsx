import React, { useState, useEffect } from 'react';
import { Layers } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="nav-brand">
        <div className="logo-box glow-effect">
          <Layers color="white" size={24} />
        </div>
        <span className="brand-text">Nexus<span className="text-gradient">Task</span></span>
      </div>
      
      <nav className="nav-links">
        <a href="#features">Features</a>
        <a href="#demo">Live Demo</a>
        <a href="#analytics">Analytics</a>
      </nav>

      <div className="nav-actions">
        <button className="btn-text log-in-btn">Log In</button>
        <button className="btn btn-primary">Get Started</button>
      </div>
    </header>
  );
}
