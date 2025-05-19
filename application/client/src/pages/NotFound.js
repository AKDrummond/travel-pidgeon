/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: NotFound.js
 *
 * Description:: The Notfound page is used when all routes are checked 
 * and the current url is not among them.
 *
 **************************************************************/
import React from "react";
import "./NotFound.css";

const NotFound = () => {
  return (
    <>
      <div className="notfound-container">
        <h1>404</h1>
        <p>Oops! The page you're looking for doesn't exist.</p>
        <a href="/home" className="home-link">
          ← Go back home
        </a>
      </div>
    </>
  );
};

export default NotFound;
