import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Search.css';

const SearchPage = () => {
  const [locations, setLocations] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [filters, setFilters] = useState({});
  
  useEffect(() => {
    axios.get('/api/search', { params: filters })
      .then(res => setLocations(res.data.locations || []));
    axios.get('/api/home/top-locations')
      .then(res => setTopLocations(res.data.locations || []));
  }, [filters]);

  return (
    <div className="search-container">
      <header className="search-header">
        <div className="logo">Logo</div>
        <div className="search-bar">
          <input placeholder="Search..." />
        </div>
        <div className="profile-btn">PP</div>
      </header>

      <div className="search-main">
        <div className="filters">
          <input placeholder="Tags" />
          <input placeholder="Location" />
          <input placeholder="Date" />
          <input placeholder="Text" />
          <select><option>Category</option></select>
          <select><option>Type</option></select>
          <select><option>Sort By</option></select>
          <button>Filter</button>
        </div>

        <div className="results-grid">
          {locations.map(loc => (
            <div key={loc.id} className="location-card">
              <img src={loc.media_url} alt={loc.name} />
              <div className="card-title">{loc.name}</div>
            </div>
          ))}
        </div>
        <button className="next-btn">Next</button>
      </div>

      <aside className="sidebar">
        <div className="sidebar-tabs">
          <button>Week</button>
          <button>Month</button>
          <button>All</button>
        </div>
        {topLocations.map((loc, idx) => (
          <div key={loc.id} className="sidebar-item">
            <span className="rank">{idx + 1}</span>
            <img src={loc.media_url} alt={loc.name} />
            <span>{loc.name}</span>
          </div>
        ))}
      </aside>
    </div>
  );
};

export default SearchPage;
