import React, { useState, useEffect } from 'react';
import './FabOverlay.css';
import { useNavigate } from 'react-router-dom';

const FabOverlay = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  if (!isLoggedIn) return null;

  return (
    <div className="fab-overlay">
      <div className={`fab-menu ${showMenu ? 'open' : ''}`}>
        <button onClick={() => navigate('/createlocation')}>Create Location</button>
        <button onClick={() => navigate('/createpost')}>Create Post</button>
        <button onClick={() => navigate('/createitinerary')}>Create Itinerary</button>
      </div>
      <div className="fab-main" onClick={() => setShowMenu(prev => !prev)}>
        ＋
      </div>
    </div>
  );
};

export default FabOverlay;
