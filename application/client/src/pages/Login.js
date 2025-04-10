import React, { useState } from 'react';
import axios from 'axios';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Please enter username and password');
      return;
    }

    try {
      const response = await axios.post('/api/login', {
        username,
        password,
      });

      if (response.status === 200) {
        alert('Login successful!');
        window.location.href = '/home';
      } else {
        alert('Login failed, please check your credentials');
      }
    } catch (error) {
      alert('Error during login');
      console.error(error);
    }
  };

  const handleForgotPassword = () => {
    alert('Password recovery instructions sent to your email.');
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-white shadow flex items-center justify-between p-4 z-50">
        <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        <input
          type="text"
          placeholder="Search..."
          className="border rounded px-3 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <a
          href="/signup"
          className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
        >
          Signup
        </a>
      </header>

      {/* Login Box */}
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white p-10 rounded-xl shadow-xl flex flex-col items-center w-96">
          <h2 className="text-gray-800 text-2xl font-bold mb-6">Login</h2>

          <input
            className="mb-4 p-3 rounded border w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="mb-4 p-3 rounded border w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div
            className="text-sm mb-4 text-blue-500 hover:underline cursor-pointer w-full text-right"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </div>

          <button
            className="bg-green-500 text-white p-3 rounded w-full mb-4 hover:bg-green-600 transition"
            onClick={handleLogin}
          >
            Login
          </button>

          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <a className="text-blue-500 hover:underline" href="/signup">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
