import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import logo from './logo.png';

const Header = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const isLoggedIn = !!localStorage.getItem('token');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchText.trim()) {
      navigate(`/search?keyword=${encodeURIComponent(searchText)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <img src={logo} alt="Logo" className="logo" onClick={() => navigate('/home')} />
          {isLoggedIn && (
            <button className="create-btn" onClick={() => navigate('/createlocation')}>
              +
            </button>
          )}
        </div>
        <div className="header-center">
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
        <div className="header-right">
          {isLoggedIn ? (
            <>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
              <img
                src="/profile-pic.png"
                alt="Profile"
                className="profile-pic"
                onClick={() => navigate('/profile')}
              />
            </>
          ) : (
            <button className="login-btn" onClick={() => navigate('/login')}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
