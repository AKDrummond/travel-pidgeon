/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Header.js
 *
 * Description:: Universal Header for each page, comes with 
 * logged in/out versions; link to profile, create post, home, 
 * search, languages, and logout.
 *
 **************************************************************/
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Header.css";
import logo from "../images/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [searchType, setSearchType] = useState("all");
  const [suggestions, setSuggestions] = useState([]);
  const isLoggedIn = !!localStorage.getItem("token");

  const handleSearch = async (e) => {
    if (e.key === "Enter" && searchText.trim()) {
      navigate(
        `/search?type=${searchType}&keyword=${encodeURIComponent(searchText)}`
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    localStorage.setItem("language", newLang);
    setLanguage(newLang);
    window.location.reload(); // full refresh to apply to all components
  };

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchText.trim()) return setSuggestions([]);
      try {
        const res = await axios.get(
          `/api/search/suggest?type=${searchType}&keyword=${searchText}`
        );
        setSuggestions(res.data);
      } catch (err) {
        console.error("Suggestion fetch error:", err);
      }
    };
    const timeout = setTimeout(fetchSuggestions, 200);
    return () => clearTimeout(timeout);
  }, [searchText, searchType]);

  const handleSuggestionClick = (suggestion) => {
    setSearchText(suggestion);
    navigate(
      `/search?type=${searchType}&keyword=${encodeURIComponent(suggestion)}`
    );
    setSuggestions([]);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <span className="company-name">TravelPigeon</span>
          <img
            src={logo}
            alt="Logo"
            className="logo"
            onClick={() => navigate("/home")}
          />
          {isLoggedIn && (
            <button
              className="create-btn"
              onClick={() => navigate("/createlocation")}
            >
              +
            </button>
          )}
        </div>

        <div className="header-center">
          <div className="search-wrapper">
            <select
              className="search-select"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="all">{language === "gd" ? "Uile" : "All"}</option>
              <option value="location">
                {language === "gd" ? "Àite" : "Location"}
              </option>
              <option value="itinerary">
                {language === "gd" ? "Clàr-siubhail" : "Itinerary"}
              </option>
              <option value="user">
                {language === "gd" ? "Cleachdaiche" : "User"}
              </option>
              <option value="post">
                {language === "gd" ? "Post" : "Post"}
              </option>
            </select>
            <div className="search-input-container">
              <input
                type="text"
                className="search-bar"
                placeholder={
                  language === "gd"
                    ? "Lorg Àiteachan, Puist, Cleachdaichean is eile..."
                    : "Search Locations, Posts, Users, and more..."
                }
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={handleSearch}
              />
              {suggestions.length > 0 && (
                <ul className="search-suggestions">
                  {suggestions.map((s, idx) => (
                    <li key={idx} onClick={() => handleSuggestionClick(s)}>
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="header-right">
          <select
            value={language}
            onChange={handleLanguageChange}
            className="language-select"
          >
            <option value="en">English</option>
            <option value="gd">Scots Gaelic</option>
          </select>
          {isLoggedIn ? (
            <>
              <button className="logout-btn" onClick={handleLogout}>
                {language === "gd" ? "Soidhnig a-mach" : "Logout"}
              </button>
              <img
                src="/profile-pic.png"
                alt="Profile"
                className="profile-pic"
                onClick={() => {
                  const token = localStorage.getItem("token");
                  if (token) {
                    const payload = JSON.parse(atob(token.split(".")[1]));
                    navigate(`/Profile/${payload.userId}`);
                  }
                }}
              />
            </>
          ) : (
            <button className="login-btn" onClick={() => navigate("/login")}>
              {language === "gd" ? "Soidhnig a-steach" : "Login"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
