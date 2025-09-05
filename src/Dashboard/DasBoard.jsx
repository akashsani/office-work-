// src/pages/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
//import banner from "../assets/banner.jpg"; // your image

const Dashboard = () => {
  return (
    <div className="company-dashboard">
      <div className="overlay">
        <header className="company-header">
          <img src="" alt="Company Banner" className="company-banner" />
          <h1 className="company-name">Welcome To Cranesoul Enginnering PVT. LTD.</h1>
          <p className="company-tagline">Innovate • Connect • Grow</p>
        </header>

        <main className="dashboard-sections">
          <Link to="/Certificate" className="section-card">CERTIFICATE</Link>
          <Link to="/Inspection" className="section-card">INSPECTION</Link>
          <Link to="/section-three" className="section-card">AMC SERVICES</Link>
          <Link to="/section-four" className="section-card">RIDES</Link>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
