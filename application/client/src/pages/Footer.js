import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <p>© {new Date().getFullYear()} TravelPidgeon. All rights reserved.</p>
      </div>
      <div className="footer-center">
        <a href="/about">About Team </a>
        <span>|</span>
        <a href="/work">Work Opportunities </a>
        <span>|</span>
        <a href="/terms">Terms of Service </a>
        <span>|</span>
        <a href="/privacy">Privacy Policy </a>
      </div>
      <div className="footer-right">
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
      </div>
    </footer>
  );
};

export default Footer;