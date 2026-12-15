import React from 'react';
import './styles/Hero.css';

const Hero = ({ user, onJoinClick, onAdvisorClick }) => {
  return (
    <section className="hero" id="Hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-badge">
            {user ? `Welcome back, ${user.name}` : 'IRONFIT ELITE • PERSONAL FITNESS HUB'}
          </span>

          <h1 className="hero-title">
            BUILD YOUR <span>BODY</span> &amp; MASTER EVERY STEP
          </h1>

          <p className="hero-subtitle">
            Follow science-backed muscle splits, get personalized calorie and protein advice, and
            track your transformation step by step with IronFit Elite coaches.
          </p>

          <div className="hero-buttons">
            <button type="button" className="btn-primary" onClick={onAdvisorClick}>
              Get Your 5-Step Plan
            </button>
            {user ? (
              <a className="btn-secondary" href="#BodyBuilding">
                Explore Body Guide
              </a>
            ) : (
              <button type="button" className="btn-secondary" onClick={onJoinClick}>
                Register / Login
              </button>
            )}
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>4 Zones</strong>
              <span>Targeted Body Blueprints</span>
            </div>
            <div className="hero-stat">
              <strong>5 Steps</strong>
              <span>Guided User Advice</span>
            </div>
            <div className="hero-stat">
              <strong>100%</strong>
              <span>Trackable Member Plan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
