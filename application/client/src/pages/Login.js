import React, { useState } from 'react';
import axios from 'axios';
import Header from './Header';
import './Login.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Please enter username and password');
      return;
    }

    try {
      const response = await axios.post('/api/user/login', { username, password });

      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        alert('Login successful!');
        window.location.href = '/home';
      } else {
        alert('Login failed, please check your credentials');
      }
    } catch (error) {
      alert('Error during login');
    }
  };

  const handleForgotPassword = () => {
    alert('Password recovery instructions sent to your email.');
  };

  return (
    <>
      <Header />
      <div className="login-container">
        <div className="login-box">
          <h2>Username</h2>
          <input
            className="input-field"
            placeholder="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="input-field"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="forgot-password" onClick={handleForgotPassword}>
            Forgot password?
          </div>
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
          <p className="signup-link">
            Don’t have an account? <a href="/signup">Sign Up</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
