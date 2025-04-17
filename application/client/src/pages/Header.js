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

  return (
    <header className="header">
      <div className="header-left" onClick={() => navigate('/home')}>
        <img src={logo} alt="Logo" className="logo" />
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
          <img
            src="/profile-pic.png"
            alt="Profile"
            className="profile-pic"
            onClick={() => navigate('/profile')}
          />
        ) : (
          <button className="login-btn" onClick={() => navigate('/login')}>
            Login
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
