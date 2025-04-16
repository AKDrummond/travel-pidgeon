import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import './Home.css';

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [categories] = useState(['Food', 'Parks', 'Hiking', 'Nightlife']);
  const [activeSlide, setActiveSlide] = useState(0);
  const slideInterval = useRef(null);

  useEffect(() => {
    axios.get('/api/location/search', { params: { keyword: 'featured' } })
      .then((res) => setFeatured(res.data.retVal || []));
    axios.get('/api/location/search', { params: { keyword: 'top' } })
      .then((res) => setTopLocations(res.data.retVal || []));
  }, []);

  useEffect(() => {
    slideInterval.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featured.length);
    }, 5000);
    return () => clearInterval(slideInterval.current);
  }, [featured]);

  return (
    <div className="home-container">
      <header className="header">
        <img src="/logo.png" alt="Logo" className="logo"/>
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <button>🔍</button>
        </div>
        <button className="login-btn">Login</button>
      </header>

      <div className="main-content">
        <div className="featured-carousel">
          {featured.map((item, idx) => (
            <img
              key={item.location_id}
              src={item.media_url}
              alt={item.name}
              className={idx === activeSlide ? 'active' : ''}
            />
          ))}
        </div>

        <div className="categories">
          {categories.map((cat) => <button key={cat}>{cat}</button>)}
        </div>

        <div className="locations-grid">
          {featured.map((loc) => (
            <div key={loc.location_id} className="location-card">
              <img src={loc.media_url} alt={loc.name} />
              <div className="card-info">
                <span className="card-title">{loc.name}</span>
                <div className="card-tags">
                  <span>{loc.type || 'Type'}</span>
                  <span>{loc.distance || '0'} mi</span>
                  <span>★ {loc.rating || '0'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="sidebar">
        <h3>Top Locations</h3>
        {topLocations.map((loc, idx) => (
          <div key={loc.location_id} className="sidebar-item">
            <span className="rank">{idx + 1}</span>
            <img src={loc.media_url} alt={loc.name} />
            <span className="sidebar-title">{loc.name}</span>
          </div>
        ))}
      </aside>
    </div>
  );
};

export default HomePage;
