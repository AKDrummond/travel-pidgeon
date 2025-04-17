import React from 'react';
import Header from './Header';
import './NotFound.css';

const NotFound = () => {
  return (
    <>
      <Header />
      <div className="notfound-container">
        <h1>404</h1>
        <p>Oops! The page you're looking for doesn't exist.</p>
        <a href="/home" className="home-link">← Go back home</a>
      </div>
    </>
  );
};

export default NotFound;
