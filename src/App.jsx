import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveBoard from './components/InteractiveBoard';
import Analytics from './components/Analytics';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container relative">
      <Navbar />
      <Hero />
      <Features />
      <InteractiveBoard />
      <Analytics />
      <Footer />
    </div>
  );
}

export default App;
