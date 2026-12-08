import React, { useState } from 'react';
import './Navbar.css';

const LINKS = [
  { id: 'home', label: 'Home', tab: 'services' },
  { id: 'services', label: 'Services', tab: 'services' },
  { id: 'products', label: 'Products', tab: 'products' },
  { id: 'about', label: 'About', tab: 'about' }
];

export default function Navbar({ onNavigate = () => {} }) {
  const [open, setOpen] = useState(false);

  const navigate = (id, tab) => {
    setOpen(false);
    onNavigate(id, tab);
  };

  return (
    <header className="t360-site-header">
      <nav className="t360-navbar" aria-label="Primary Navigation">
        <a
          href="#home"
          className="t360-brand"
          onClick={(event) => {
            event.preventDefault();
            navigate('home', 'services');
          }}
        >
          <span className="t360-brand-text">
            THIRAN360<span className="t360-ai-suffix">ai</span>
          </span>
        </a>

        <button
          type="button"
          className="t360-menu-toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          Menu
        </button>

        <div className={`t360-nav-right ${open ? 'is-open' : ''}`}>
          <ul className="t360-nav-links">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={link.id === 'home' ? 'is-active' : ''}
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
            className="t360-btn-contact"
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
