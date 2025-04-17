import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import './Home.css';

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [categories] = useState(['Food', 'Parks', 'Hiking', 'Nightlife']);
  const [activeSlide, setActiveSlide] = useState(0);
  const slideInterval = useRef(null);
  const navigate = useNavigate();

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
    <>
      <Header />
      <div className="home-container">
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
            {categories.map((cat) => (
              <button key={cat} onClick={() => navigate(`/search?keyword=${cat}`)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="locations-grid">
            {featured.map((loc) => (
              <div
                key={loc.location_id}
                className="location-card"
                onClick={() => navigate(`/location/${loc.location_id}`)}
              >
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
            <div
              key={loc.location_id}
              className="sidebar-item"
              onClick={() => navigate(`/location/${loc.location_id}`)}
            >
              <span className="rank">{idx + 1}</span>
              <img src={loc.media_url} alt={loc.name} />
              <span className="sidebar-title">{loc.name}</span>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
};

export default HomePage;
