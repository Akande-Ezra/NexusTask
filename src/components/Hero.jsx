import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-orb orb-1"></div>
      <div className="hero-orb orb-2"></div>
      
      <div className="container hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-badge"
        >
          <Zap size={16} color="var(--accent-primary)" />
          <span>Introducing NexusTask 2.0 - The entirely new way to work.</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hero-title"
        >
          Manage tasks at the speed of <span className="text-gradient">thought.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hero-subtitle"
        >
          A unified workspace that brings your teams, tools, and workflows together. Designed for modern teams that demand speed and beauty.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hero-actions"
        >
          <button className="btn btn-primary hero-btn">
            Start for free <ArrowRight size={20} />
          </button>
          <button className="btn btn-secondary hero-btn">
            Book a Demo
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-mockup-wrapper glow-effect glass-panel"
        >
          <div className="hero-mockup">
            <div className="mockup-topbar">
              <div className="dot dot-red"></div>
              <div className="dot dot-yellow"></div>
              <div className="dot dot-green"></div>
            </div>
            
            <div className="mockup-body">
              <div className="mockup-sidebar">
                <div className="mockup-item item-full"></div>
                <div className="mockup-item item-full bright"></div>
                <div className="mockup-item item-full mt-auto"></div>
                <div className="mockup-item item-short"></div>
              </div>
              <div className="mockup-main">
                <div className="mockup-header-row">
                  <div className="mockup-item item-thick"></div>
                  <div className="mockup-pill"></div>
                </div>
                <div className="mockup-cards">
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                  <div className="mockup-card"></div>
                </div>
                <div className="mockup-content-area"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
