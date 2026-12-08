import React from 'react';
import './Hero.css';

export default function Hero({
  onStart = () => {},
  onLearnMore = () => {},
  image = '/hero-image.jpeg'
}) {
  return (
    <section id="home" className="t360-hero">
      <div className="t360-hero__text">
        <span className="t360-hero__badge">360° AI &amp; DIGITAL ENGINEERING</span>
        <h1>Transform Ideas Into Reality</h1>
        <p>
          We build advanced AI solutions and digital engineering platforms that
          accelerate innovation.
        </p>
        <div className="t360-hero__actions">
          <button type="button" className="t360-hero__btn" onClick={onStart}>
            Get Started
          </button>
          <button
            type="button"
            className="t360-hero__btn t360-hero__btn--ghost"
            onClick={onLearnMore}
          >
            Learn More
          </button>
        </div>
      </div>
      <div className="t360-hero__card">
        {image && <img src={image} alt="AI and digital engineering" />}
      </div>
    </section>
  );
}
