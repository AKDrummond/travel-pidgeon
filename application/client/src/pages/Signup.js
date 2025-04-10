import React, { useState } from 'react';
import axios from 'axios';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [isCodeValid, setIsCodeValid] = useState(false);

  const handleCodeSend = () => {
    if (code === '1234') {
      alert('Code accepted! You can now complete signup.');
      setIsCodeValid(true);
    } else {
      alert('Invalid code. Try "1234".');
      setIsCodeValid(false);
    }
  };

  const handleSignup = async () => {
    if (!email || !password || !code) {
      alert('Please fill all fields');
      return;
    }

    if (!isCodeValid) {
      alert('Please enter the correct code before signing up.');
      return;
    }

    try {
      const response = await axios.post('/api/user/signup', {
        email,
        password,
        code,
      });

      if (response.status === 201) {
        alert('Signup successful!');
        window.location.href = '/login';
      } else {
        alert('Signup failed');
      }
    } catch (error) {
      alert('Error during signup');
      console.error(error);
    }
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

      {/* Signup Box */}
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white p-10 rounded-xl shadow-xl flex flex-col items-center w-96">
          <h2 className="text-gray-800 text-2xl font-bold mb-6">Signup</h2>

          <input
            className="mb-4 p-3 rounded border w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="mb-4 p-3 rounded border w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex w-full mb-4">
            <input
              className="p-3 rounded-l border-t border-l border-b w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="6-digit code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600 transition"
              onClick={handleCodeSend}
            >
              Send
            </button>
          </div>

          <button
            className={`p-3 rounded w-full mb-4 text-white transition ${isCodeValid ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400 cursor-not-allowed'}`}
            onClick={handleSignup}
            disabled={!isCodeValid}
          >
            Next
          </button>

          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a className="text-blue-500 hover:underline" href="/login">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
