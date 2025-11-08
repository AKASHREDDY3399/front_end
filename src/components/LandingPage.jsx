import React, { useState } from "react";
import { Leaf, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <Leaf className="icon-green" />
            <span className="logo-text">NutriBalance</span>
          </div>

          <nav className="nav-desktop">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <button onClick={() => navigate("/login")}>Login</button>
            <button className="btn-green" onClick={() => navigate("/login")}>
              Sign Up
            </button>
          </nav>

          <button
            className="menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="nav-mobile">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <button onClick={() => navigate("/login")}>Login</button>
            <button
              className="btn-green"
              onClick={() => navigate("/login")}
            >
              Sign Up
            </button>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Balance Your Diet, Detect Nutrient Deficiencies Early.</h1>
            <p>Personalized diet plans and nutrient tracking for kids and teens.</p>
            <div className="hero-buttons">
              <button className="btn-green" onClick={() => navigate("/login")}>
                Get Started
              </button>
              <button className="btn-outline-green">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
