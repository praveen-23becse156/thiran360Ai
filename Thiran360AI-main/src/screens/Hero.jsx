import React from 'react';
import './Hero.css';

const LOGO_SRC = '/hero-image.jpeg';

export default function Hero({
  onStart = () => {},
  onLearnMore = () => {},
  image = LOGO_SRC
}) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <span className="hero-badge">360° AI &amp; Digital Engineering</span>
        <h1 className="hero-title">Transform Ideas Into Reality</h1>
        <p className="hero-desc">
          We build advanced AI solutions and digital engineering platforms that accelerate innovation.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn-primary" onClick={onStart}>
            Get Started
          </button>
          <button type="button" className="btn-secondary" onClick={onLearnMore}>
            Learn More
          </button>
        </div>
      </div>
      <div className="hero-visual">
        {image && (
          <div className="hero-image-card">
            <img src={image} alt="Thiran360 AI digital engineering" />
          </div>
        )}
      </div>
    </section>
  );
}
