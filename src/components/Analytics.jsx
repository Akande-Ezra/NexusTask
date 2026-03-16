import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, CheckCircle } from 'lucide-react';
import './Analytics.css';

export default function Analytics() {
  return (
    <section className="analytics-section" id="analytics">
      <div className="container">
        <div className="analytics-grid">
          
          <div className="analytics-content">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="section-title"
            >
              Measure what <span className="text-secondary">matters.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="analytics-text"
            >
              Gain unprecedented visibility into your team's velocity and unblock bottlenecks before they happen. Beautiful, intelligent reports built automatically from your day-to-day work.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="stats-container"
            >
              <div className="stat-card">
                <div className="stat-icon"><CheckCircle size={20} color="#10b981" /></div>
                <div className="stat-value">2,845</div>
                <div className="stat-label">Tasks Completed</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><TrendingUp size={20} color="#3b82f6" /></div>
                <div className="stat-value">+24%</div>
                <div className="stat-label">Velocity Increase</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Clock size={20} color="#8b5cf6" /></div>
                <div className="stat-value">1.4 Days</div>
                <div className="stat-label">Avg Resolution Time</div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="analytics-chart-wrapper"
          >
            <div className="chart-card glass-panel glow-effect">
              <div className="chart-header">
                <div>
                  <h4 className="chart-title">Team Velocity</h4>
                  <p className="chart-subtitle">Completed story points over time</p>
                </div>
                <div className="chart-actions">
                  <span className="chart-badge">Last 30 Days</span>
                </div>
              </div>
              
              <div className="svg-container">
                <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="chart-svg">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="500" y2="50" className="grid-line" />
                  <line x1="0" y1="100" x2="500" y2="100" className="grid-line" />
                  <line x1="0" y1="150" x2="500" y2="150" className="grid-line" />
                  
                  {/* Glowing Path */}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  <path d="M0,180 L50,150 L100,160 L150,110 L200,120 L250,70 L300,90 L350,40 L400,60 L450,20 L500,30 L500,200 L0,200 Z" fill="url(#gradient)" />
                  <polyline points="0,180 50,150 100,160 150,110 200,120 250,70 300,90 350,40 400,60 450,20 500,30" className="line-path" />
                  
                  {/* Data Points */}
                  <circle cx="250" cy="70" r="5" className="data-point" />
                  <circle cx="350" cy="40" r="5" className="data-point" />
                  <circle cx="450" cy="20" r="5" className="data-point" />
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
