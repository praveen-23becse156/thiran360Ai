import React from 'react';
import './Hero.css';

const LOGO_SRC = '/hero-image.jpeg';

export default function Hero({ onStart = () => {}, image = LOGO_SRC }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <span className="hero-badge">360° AI &amp; DIGITAL ENGINEERING</span>
        <h1>
          Transform Ideas Into <span>Digital Reality</span>
        </h1>
        <p>Innovative technology solutions built for the next generation</p>
        <button type="button" className="hero-cta" onClick={onStart}>
          Start a Project
        </button>
      </div>
      <div className="hero-visual">
        {image && <img src={image} alt="Thiran360 AI" />}
      </div>
    </section>
  );
}
