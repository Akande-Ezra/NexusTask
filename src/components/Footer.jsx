import React from 'react';
import { Layers } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="flex items-center gap-2 mb-4">
              <div className="logo-box" style={{ width: '32px', height: '32px' }}>
                <Layers color="white" size={20} />
              </div>
              <span className="text-xl font-bold">NexusTask</span>
            </div>
            <p className="footer-tagline">
              The modern standard for collaborative work. Beautiful, fast, and engineered for high-performance teams.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h5 className="footer-heading">Product</h5>
            <a href="#" className="footer-link">Features</a>
            <a href="#" className="footer-link">Integrations</a>
            <a href="#" className="footer-link">Pricing</a>
            <a href="#" className="footer-link">Changelog</a>
          </div>
          
          <div className="footer-links-group">
            <h5 className="footer-heading">Company</h5>
            <a href="#" className="footer-link">About Us</a>
            <a href="#" className="footer-link">Careers</a>
            <a href="#" className="footer-link">Blog</a>
            <a href="#" className="footer-link">Contact</a>
          </div>
          
          <div className="footer-links-group">
            <h5 className="footer-heading">Legal</h5>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Cookie Policy</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} NexusTask Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
