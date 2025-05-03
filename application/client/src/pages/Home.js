import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import fallbackimg from './fallback.png';
import './Home.css';

const categories = [
  'Food', 'Park', 'Walk', 'View', 'Hiking',
  'Nightlife', 'Cafe', 'Museum', 'Beach', 'Landmark'
];

const fallbackLocation = {
  location_id: 'fallback',
  name: 'Sample Location',
  description: 'A sample description of the location for preview.',
  created_at: new Date().toISOString(),
  tags: 'Sample',
  media_url: fallbackimg,
};

const HomePage = () => {
  const [grouped, setGrouped] = useState({});
  const [carouselLoc, setCarouselLoc] = useState(Array(5).fill(fallbackLocation));
  const [carouselIndex, setCarouselIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/location/everything')
      .then(res => {
        const all = res.data.retVal || [];

        const catMap = {};
        categories.forEach(cat => {
          const matches = all.filter(loc =>
            (loc.tags && loc.tags.toLowerCase().includes(cat.toLowerCase())) ||
            (loc.name && loc.name.toLowerCase().includes(cat.toLowerCase())) ||
            (loc.description && loc.description.toLowerCase().includes(cat.toLowerCase()))
          );
          const placeholders = Array(Math.max(0, 5 - matches.length)).fill(fallbackLocation);
          catMap[cat] = [...matches, ...placeholders].slice(0, 5);
        });

        setGrouped(catMap);
        setCarouselLoc(all.length > 0 ? all.slice(0, 5) : Array(5).fill(fallbackLocation));
      })
      .catch(() => {
        const fallbackGrouped = Object.fromEntries(categories.map(c => [c, Array(5).fill(fallbackLocation)]));
        setGrouped(fallbackGrouped);
        setCarouselLoc(Array(5).fill(fallbackLocation));
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex(i => (i + 1) % carouselLoc.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselLoc]);

  const getFirstImage = (mediaStr) => {
    const urls = mediaStr?.split(' ') || [];
    return urls.find(url => url.match(/\.(jpg|jpeg|png|gif)$/i));
  };

  const current = carouselLoc[carouselIndex] || fallbackLocation;

  return (
    <>
      <Header />
      <div className="styled-home">
        
        {}
        <div className="intro-carousel-container">
          <div className="intro-text">
            <h1>Discover Amazing Places</h1>
            <p>
              TravelPigeon helps you find, share, and explore the best local experiences—
              from cozy cafes to breathtaking hikes. Scroll through top picks, or dive deep
              by category to plan your next adventure.
            </p>
          </div>

          <div className="carousel">
            <div
              className="carousel-image-wrapper"
              onClick={() => navigate(`/location/${current.location_id}`)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={getFirstImage(current.media_url) || fallbackimg}
                alt={current.name}
                className="carousel-img"
              />
              <div className="carousel-overlay">
                <div className="carousel-text">
                  <h3>{current.name}</h3>
                  <p className="carousel-date">
                    {new Date(current.created_at).toLocaleDateString()}
                  </p>
                  <p className="carousel-desc">{current.description}</p>
                  <span className="carousel-tag">
                    {(current.tags || '').split(',')[0]}
                  </span>
                </div>
              </div>
            </div>

            <div className="carousel-dots">
              {carouselLoc.map((_, i) => (
                <span key={i} className={i === carouselIndex ? 'dot active' : 'dot'}></span>
              ))}
            </div>
          </div>
        </div>

        <h2 className="section-title">Top Picks</h2>

        {categories.map(cat => (
          <div key={cat} className="category-block">
            <div className="category-header">
              <h3>{cat}</h3>
              <button
                className="view-all"
                onClick={() => navigate(`/search?keyword=${encodeURIComponent(cat)}`)}
              >
                View All
              </button>
            </div>

            <div className="location-row">
              {(grouped[cat] || []).map((loc, i) => (
                <div
                  key={`${loc.location_id}-${i}`}
                  className="location-card"
                  onClick={() => navigate(`/location/${loc.location_id}`)}
                >
                  <img
                    className="card-image"
                    src={getFirstImage(loc.media_url) || fallbackimg}
                    alt={loc.name}
                  />
                  <div className="card-title">{loc.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="footer-button">
          <button className="search-btn" onClick={() => navigate('/search')}>Search</button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
