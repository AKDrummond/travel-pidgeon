import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Team from './pages/Team';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import SearchPage from './pages/Search';
import HomePage from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Team />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path='/home' element={<HomePage/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;