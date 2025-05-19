/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Footer.js
 *
 * Description:: Universal page footer with links to team, work 
 * ops, terms, contact us, and socials.
 *
 **************************************************************/
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <p1>
          © {new Date().getFullYear()} TravelPidgeon. All rights reserved.
        </p1>
      </div>
      <div className="footer-center">
        <a href="/about">About Team </a>
        <span> | </span>
        <a href="/work">Work Opportunities </a>
        <span> | </span>
        <a href="/terms">Terms of Service </a>
        <span> | </span>
        <a href="/privacy">Privacy Policy </a>
      </div>
      <div className="footer-right">
        <p1 className="contact"> Contact us at </p1>
        <a
          className="footer-right-a"
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Twitter
        </a>
        <a
          className="footer-right-b"
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
        <a
          className="footer-right-c"
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
    </footer>
  );
};

export default Footer;
