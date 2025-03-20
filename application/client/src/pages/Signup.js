import React, { useState } from 'react';
import axios from 'axios';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendCode = async () => {
    if (!email) {
      alert('Please enter your email');
      return;
    }
    try {
      await axios.post('/api/sendVerificationCode', { email });
      setSent(true);
      alert('Verification code sent. Check your email.');
    } catch (error) {
      alert('Error sending verification code');
    }
  };

  const handleSignup = async () => {
    if (!email || !password || !username || !code) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await axios.post('/api/signup', {
        email,
        password,
        username,
        verificationCode: code,
      });
      if (response.status === 200) {
        alert('Signup successful!');
        window.location.href = '/login';
      } else {
        alert('Signup failed');
      }
    } catch (error) {
      alert('Error during signup');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-300">
      <div className="absolute top-5 left-5 p-2 bg-gray-400">Logo</div>

      <div className="bg-gray-400 p-10 rounded-xl shadow-lg flex flex-col items-center">
        <h2 className="text-white text-xl mb-5">Signup</h2>

        <input
          className="mb-3 p-2 rounded w-full"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="mb-3 p-2 rounded w-full"
          placeholder="Username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="mb-3 p-2 rounded w-full"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex mb-3 w-full">
          <input
            className="p-2 rounded flex-grow"
            placeholder="6-digit code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            className="ml-2 p-2 rounded bg-gray-500 text-white"
            onClick={handleSendCode}
            disabled={sent}
          >
            Send
          </button>
        </div>

        <button
          className="bg-gray-500 text-white p-2 rounded w-full"
          onClick={handleSignup}
        >
          Next
        </button>

        <p className="text-sm mt-3">
          Already have an account?{' '}
          <a className="text-blue-500" href="/login">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;