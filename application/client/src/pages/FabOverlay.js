/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: FabOverlay.js
 *
 * Description:: Universal overlayed sticky component allowing 
 * logged in users to more easily create posts, locations, and itineraries.
 *
 **************************************************************/
import React, { useState, useEffect } from "react";
import "./FabOverlay.css";
import { useNavigate } from "react-router-dom";

const FabOverlay = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  if (!isLoggedIn) return null;

  const language = localStorage.getItem("language") || "en";

  return (
    <div className="fab-overlay">
      <div className={`fab-menu ${showMenu ? "open" : ""}`}>
        <button onClick={() => navigate("/createlocation")}>
          {language === "gd" ? "Cruthaich Àite" : "Create Location"}
        </button>
        <button onClick={() => navigate("/createpost")}>
          {language === "gd" ? "Cruthaich Post" : "Create Post"}
        </button>
        <button onClick={() => navigate("/createitinerary")}>
          {language === "gd" ? "Cruthaich clàr-siubhail" : "Create Itinerary"}
        </button>
      </div>
      <div className="fab-main" onClick={() => setShowMenu((prev) => !prev)}>
        ＋
      </div>
    </div>
  );
};

export default FabOverlay;
