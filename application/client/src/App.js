import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Team from './pages/Team';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import SearchPage from './pages/Search';
import HomePage from './pages/Home';
import CreatePost from './pages/CreatePost';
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
        <Route path="/CreatePost" element={<CreatePost />} />
        <Route path="/ViewLocation" element={<ViewLocation />} />
	<Route path="/NotFound" element={<NotFound />} />
        <Route path='/home' element={<HomePage/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;