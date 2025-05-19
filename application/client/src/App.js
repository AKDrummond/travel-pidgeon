/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond, Leonardo
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond, L-Marquez
 * Project:: TravelPigeon
 *
 * File:: App.js
 *
 * Description:: Used to apply universal components and routes.
 *
 **************************************************************/
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TeamPage from "./pages/Team";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import SearchPage from "./pages/Search";
import HomePage from "./pages/Home";
import CreateLocation from "./pages/CreateLocation";
import ViewLocation from "./pages/ViewLocation";
import NotFound from "./pages/NotFound";
import EditLocation from "./pages/EditLocation";
import Profile from "./pages/Profile";
import TermsOfService from "./pages/TermsOfService";
import FabOverlay from "./pages/FabOverlay";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WorkOpportunities from "./pages/WorkOpportunities";
import EditProfile from "./pages/EditProfile";
import Itinerary from "./pages/Itinerary";
import CreateItinerary from "./pages/CreateItinerary";
//import EditItinerary from "./pages/EditItinerary";
import ViewItinerary from "./pages/ViewItinerary";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CreatePost from "./pages/CreatePost";
import ViewPost from "./pages/ViewPost";

function App() {
  return (
    <Router>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <Routes>
          <Route path="/Itinerary" element={<Itinerary />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/CreateLocation" element={<CreateLocation />} />
          <Route path="/location/:locationid" element={<ViewLocation />} />
          <Route path="/Post/:postid" element={<ViewPost />} />
          <Route path="/itinerary/:itineraryid" element={<ViewItinerary />} />
          <Route path="/CreateItinerary" element={<CreateItinerary />} />
          <Route path="/about" element={<TeamPage />} />
          <Route path="/home" element={<HomePage />}></Route>
          <Route
            path="/EditLocation/:locationid"
            element={<EditLocation />}
          ></Route>
          <Route path="/Profile/:profileid" element={<Profile />}></Route>
          <Route
            path="/EditProfile/:profileid"
            element={<EditProfile />}
          ></Route>
          <Route path="/terms" element={<TermsOfService />}></Route>
          <Route path="/privacy" element={<PrivacyPolicy />}></Route>
          <Route path="/work" element={<WorkOpportunities />} />
          <Route path="/CreatePost" element={<CreatePost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FabOverlay />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
