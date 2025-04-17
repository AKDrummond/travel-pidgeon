import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import './Home.css';

const categories = [
  'Food', 'Park', 'Walk', 'View', 'Hiking',
  'Nightlife', 'Cafe', 'Museum', 'Beach', 'Landmark'
];

const HomePage = () => {
  const [locations, setLocations] = useState([]);
  const [grouped, setGrouped] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/location/everything')
      .then(res => {
        const all = res.data.retVal || [];
        setLocations(all);
        const catMap = {};
        categories.forEach(cat => {
          catMap[cat] = all.filter(loc =>
            (loc.tags && loc.tags.toLowerCase().includes(cat.toLowerCase())) ||
            (loc.name && loc.name.toLowerCase().includes(cat.toLowerCase())) ||
            (loc.description && loc.description.toLowerCase().includes(cat.toLowerCase()))
          );
        });
        setGrouped(catMap);
      });
  }, []);

  const getFirstImage = (mediaStr) => {
    const urls = mediaStr?.split(' ') || [];
    return urls.find(url => url.match(/\.(jpg|jpeg|png|gif)$/i));
  };

  return (
    <>
      <Header />
      <div className="homepage styled-home">
        <h2 className="section-title">Top Picks</h2>

        {categories.map(cat => (
          grouped[cat]?.length > 0 && (
            <div key={cat} className="category-block">
              <div className="category-header">
                <h3 className="category-title">{cat}</h3>
                <button className="view-all" onClick={() => navigate(`/search?keyword=${encodeURIComponent(cat)}`)}>View All</button>
              </div>
              <div className="location-row">
                {grouped[cat].slice(0, 4).map(loc => (
                  <div
                    key={loc.location_id}
                    className="location-card styled-card"
                    onClick={() => navigate(`/location/${loc.location_id}`)}
                  >
                    <img className="card-image" src={getFirstImage(loc.media_url) || '/fallback.jpg'} alt={loc.name} />
                    <div className="card-title">{loc.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}

        <div className="footer-button">
          <button className="search-btn" onClick={() => navigate('/search')}>Search</button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
