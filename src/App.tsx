import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import CarDetail from "./components/CarDetail";
import NewCarsPage from "./components/NewCarsPage";
import UpcomingCarsPage from "./components/UpcomingCarsPage";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/car/:id" element={<CarDetail />} />
            <Route path="/new-cars" element={<NewCarsPage />} />
            <Route path="/upcoming-cars" element={<UpcomingCarsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
