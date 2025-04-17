import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TeamPage from './pages/Team';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import SearchPage from './pages/Search';
import HomePage from './pages/Home';
import CreateLocation from './pages/CreateLocation';
import ViewLocation from './pages/ViewLocation';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/CreateLocation" element={<CreateLocation />} />
        <Route path="/location/:locationid" element={<ViewLocation />} />
        <Route path="/Team" element={<TeamPage />} />
        <Route path='/home' element={<HomePage/>}></Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;