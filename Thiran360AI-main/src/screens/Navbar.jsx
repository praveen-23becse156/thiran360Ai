import React, { useState } from 'react';
import './Navbar.css';

const LINKS = [
  { id: 'home', label: 'Home', tab: 'services' },
  { id: 'services', label: 'Services', tab: 'services' },
  { id: 'products', label: 'Products', tab: 'products' },
  { id: 'about', label: 'About', tab: 'about' },
  { id: 'contact', label: 'Careers', tab: 'contact' }
];

export default function Navbar({ onNavigate = () => {} }) {
  const [open, setOpen] = useState(false);

  const navigate = (id, tab) => {
    setOpen(false);
    onNavigate(id, tab);
  };

  return (
    <header id="thiran-main-header">
      <nav className="thiran-nav-container" aria-label="Primary Navigation">
        <a
          href="#home"
          className="thiran-brand-logo"
          aria-label="THIRAN360AI"
          onClick={(event) => {
            event.preventDefault();
            navigate('home', 'services');
          }}
        >
          <svg
            width="215"
            height="36"
            viewBox="0 0 280 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="thiranGrad" x1="0" y1="23" x2="280" y2="23" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2979FF" />
                <stop offset="50%" stopColor="#00ACC1" />
                <stop offset="100%" stopColor="#1DE9B6" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="34"
              fill="url(#thiranGrad)"
              fontFamily="Orbitron, sans-serif"
              fontWeight="800"
              fontSize="27"
              letterSpacing="1.5"
            >
              THIRAN<tspan fontWeight="600">360</tspan><tspan fontSize="23">AI</tspan>
            </text>
          </svg>
        </a>

        <button
          type="button"
          className="thiran-menu-toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          Menu
        </button>

        <div className={`thiran-nav-right ${open ? 'is-open' : ''}`}>
          <ul className="thiran-nav-links">
            {LINKS.map((link, index) => (
              <li key={`${link.label}-${index}`}>
                <a
                  href={`#${link.id}`}
                  className={index === 0 ? 'active' : ''}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(link.id, link.tab);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="thiran-contact-btn"
            onClick={(event) => {
              event.preventDefault();
              navigate('contact', 'contact');
            }}
          >
            Contact us
          </a>
        </div>
      </nav>
    </header>
  );
}
