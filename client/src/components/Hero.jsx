import React from 'react';
import heroShoe from '../assets/hero-shoe.png';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-tag">
            <span>Dropping Midnight</span>
          </div>

          <h1 className="hero-title">
            VELOCITY
            <span>V.04</span>
          </h1>

          <p className="hero-desc">
            Engineered for the absolute pursuit of speed. The V.04 series merges
            obsidian carbon plating with high-response Kinetic cushioning.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary">Discover More</button>
            <button className="btn btn-outline">View Drops</button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          <div className="hero-card-bg"></div>
          <img src={heroShoe} alt="Velocity V.04 Shoe" className="hero-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
