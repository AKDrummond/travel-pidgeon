import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [topLocations, setTopLocations] = useState([]);
  const [categories, setCategories] = useState(['Food', 'Parks', 'Hiking', 'Nightlife']);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const slideInterval = useRef(null);

  const fetchFeatured = async () => {
    try {
      const response = await axios.get('/api/location/search', { params: { keyword: 'featured' } });
      if (response.status === 200) setFeatured(response.data.retVal || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTopLocations = async () => {
    try {
      const response = await axios.get('/api/location/search', { params: { keyword: 'top' } });
      if (response.status === 200) setTopLocations(response.data.retVal || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCategory = async (category) => {
    try {
      const response = await axios.get('/api/location/search', { params: { keyword: category } });
      if (response.status === 200) setFeatured(response.data.retVal || []);
    } catch (error) {
      console.error(error);
    }
  };

  const checkLogin = () => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    fetchFeatured();
    fetchTopLocations();
    checkLogin();
  }, []);

  useEffect(() => {
    if (featured.length > 0) {
      slideInterval.current = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % featured.length);
      }, 5000);
      return () => clearInterval(slideInterval.current);
    }
  }, [featured]);

  const navigateToLocation = (id) => window.location.href = `/locations/${id}`;

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % featured.length);
  };

  const handleDotClick = (index) => {
    setActiveSlide(index);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow flex items-center justify-between p-4 z-50">
        <img src="/logo.png" alt="Logo" className="h-10 cursor-pointer" onClick={() => window.location.href = '/home'} />
        <input
          type="text"
          placeholder="Search..."
          className="border rounded px-3 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {isLoggedIn ? (
          <img
            src="/profile-pic.png"
            alt="Profile"
            className="h-10 w-10 rounded-full cursor-pointer"
            onClick={() => window.location.href = '/profile'}
          />
        ) : (
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
            onClick={() => window.location.href = '/login'}
          >
            Login
          </button>
        )}
      </header>

      <div className="flex p-5 gap-5">
        {/* Main Content */}
        <div className="flex-1 space-y-5">
          {/* Featured Carousel */}
          <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg">
            {featured.length > 0 && featured.map((item, index) => (
              <img
                key={item.location_id}
                src={item.media_url}
                alt={item.name}
                className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            {/* Manual Controls */}
            <button
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition"
              onClick={handlePrev}
            >
              ◀
            </button>
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition"
              onClick={handleNext}
            >
              ▶
            </button>
            {/* Slide Indicators */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
              {featured.map((_, idx) => (
                <span
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className={`w-3 h-3 rounded-full cursor-pointer ${idx === activeSlide ? 'bg-blue-500' : 'bg-white'} border border-gray-400`}
                ></span>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => fetchCategory(cat)}
                className="bg-white shadow px-4 py-2 rounded-full text-sm hover:bg-blue-500 hover:text-white transition"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Location Cards */}
          <div className="grid grid-cols-4 gap-4">
            {featured.map((loc) => (
              <div
                key={loc.location_id}
                className="bg-white rounded shadow-lg cursor-pointer overflow-hidden transform transition hover:scale-105 hover:shadow-xl"
                onClick={() => navigateToLocation(loc.location_id)}
              >
                <img src={loc.media_url} alt={loc.name} className="w-full h-40 object-cover" />
                <div className="p-3 space-y-2">
                  <div className="font-semibold text-sm mb-1 truncate">{loc.name}</div>
                  <div className="flex flex-wrap gap-1 text-xs">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{loc.type || 'Type'}</span>
                    <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full">{loc.distance || '0'} mi</span>
                    <span className="bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded-full">★ {loc.rating || '0'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Locations Sidebar */}
        <div className="w-1/4 bg-white p-4 rounded shadow-lg">
          <h2 className="text-lg font-semibold mb-3">Top Locations</h2>
          {topLocations.map((loc, idx) => (
            <div
              key={loc.location_id}
              className="flex items-center gap-2 my-2 cursor-pointer transform transition hover:scale-105 hover:shadow"
              onClick={() => navigateToLocation(loc.location_id)}
            >
              <div className="bg-gray-200 rounded w-8 h-8 flex items-center justify-center text-xs font-bold">{idx + 1}</div>
              <img src={loc.media_url} alt={loc.name} className="h-10 w-10 rounded object-cover" />
              <span className="text-sm font-semibold truncate">{loc.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
