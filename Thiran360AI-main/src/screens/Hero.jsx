import React from 'react';
import './Hero.css';

const LOGO_SRC = '/hero-image.jpeg';

export default function Hero({ onStart = () => {}, image = LOGO_SRC }) {
  return (
    <section id="home" className="t360-hero">
      <div>
        <span className="t360-hero__badge">360° AI &amp; DIGITAL ENGINEERING</span>
        <h1>
          Transform Ideas Into <span>Digital Reality</span>
        </h1>
        <p>Innovative technology solutions built for the next generation</p>
        <button type="button" className="t360-hero__btn" onClick={onStart}>
          Start a Project
        </button>
      </div>
      <div className="t360-hero__card">
        {image && <img src={image} alt="Thiran360 AI" />}
      </div>
    </section>
  );
}
