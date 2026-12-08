import React, { useState } from 'react';
import './Navbar.css';

const LINKS = [
  { id: 'home', label: 'Home', tab: 'services' },
  { id: 'services', label: 'Services', tab: 'services' },
  { id: 'products', label: 'Products', tab: 'products' },
  { id: 'about', label: 'About', tab: 'about' },
  { id: 'careers', label: 'Careers', tab: 'contact', target: 'contact' }
];

export default function Navbar({
  activeId = 'home',
  onNavigate = () => {},
  logoSrc = '/Thiran360.png'
}) {
  const [open, setOpen] = useState(false);

  const go = (id, tab = id) => {
    const link = LINKS.find((item) => item.id === id);
    onNavigate(link?.target || id, link?.tab || tab);
    setOpen(false);
  };

  return (
    <header className="t360-nav">
      <div className="t360-nav__inner">
        <button
          type="button"
          className="t360-nav__logo"
          onClick={() => go('home', 'services')}
          aria-label="Thiran360 AI home"
        >
          <img src={logoSrc} alt="Thiran360 AI" />
        </button>

        <nav className={`t360-nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`t360-nav__link ${activeId === link.id ? 'is-active' : ''}`}
              onClick={() => go(link.id, link.tab)}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            className="t360-nav__cta t360-nav__cta--mobile"
            onClick={() => go('contact')}
          >
            Contact us
          </button>
        </nav>

        <button
          type="button"
          className="t360-nav__cta t360-nav__cta--desktop"
          onClick={() => go('contact')}
        >
          Contact us
        </button>

        <button
          type="button"
          className="t360-nav__burger"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
