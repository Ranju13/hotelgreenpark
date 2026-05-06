import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>

      {/* Fallback image if URL fails */}
      <div
        className="hero-background"
        style={{ backgroundImage: `url('https://cdn.britannica.com/93/199193-004-5FE31544/view-Dubai-foreground-Burj-al-Arab-Hotel-United.jpg?s=1500x700&q=85')` }}
      ></div>

      <div className="hero-content">
        <h1 className="hero-title animate-up">Hotel Green Park</h1>
        <h2 className="hero-subtitle animate-up delay-1">Port Blair</h2>
        <p className="hero-tagline animate-up delay-2">
          Experience authentic South Indian flavors in a cozy, family-friendly ambience.
        </p>

        <div className="hero-cta animate-up delay-3">
          <a href="#menu" className="btn btn-primary">View Menu</a>
          <a href="#contact" className="btn btn-outline">Contact Us</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
