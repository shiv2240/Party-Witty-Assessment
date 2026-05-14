import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import FeedBids from './pages/FeedBids';
import EventListing from './pages/EventListing';
import BackgroundShapes from './components/BackgroundShapes';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <BackgroundShapes />
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<FeedBids />} />
            <Route path="/events" element={<EventListing />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
