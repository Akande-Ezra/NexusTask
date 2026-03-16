import React from 'react';
import { motion } from 'framer-motion';
import { Activity, MessageSquare, Briefcase, BarChart2 } from 'lucide-react';
import './Features.css';

const featuresData = [
  {
    icon: <Activity size={28} />,
    title: 'Real-time Updates',
    description: 'See changes as they happen. No refreshing required. Your workspace stays perfectly synced across devices instantly.'
  },
  {
    icon: <MessageSquare size={28} />,
    title: 'Team Chat',
    description: 'Contextual conversations right where the work happens. Stop switching tabs and keep everyone perfectly aligned.'
  },
  {
    icon: <Briefcase size={28} />,
    title: 'Custom Workflows',
    description: 'Adapt the tool to your team, not the other way around. Build powerful automations with our drag-and-drop editor.'
  },
  {
    icon: <BarChart2 size={28} />,
    title: 'Deep Analytics',
    description: 'Gain insights into your team\'s velocity and blockers. Beautiful, actionable charts generated entirely automatically.'
  }
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-title"
          >
            Everything you need. <br/> <span className="text-secondary">Nothing you don't.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-subtitle"
          >
            A carefully curated set of powerful tools designed to help high-performing teams execute flawlessly without the typical enterprise bloat.
          </motion.p>
        </div>

        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
              className="feature-card glass-panel glow-effect"
            >
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
