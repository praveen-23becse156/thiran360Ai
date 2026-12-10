import { useEffect, useState } from 'react';
import './Navbar.css';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'clients', label: 'Clients' },
  { id: 'contact', label: 'Contact' }
];

const NAV_OFFSET = 100;

export default function Navbar({ logoSrc, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = 'home';
      for (const link of LINKS) {
        const element = document.getElementById(link.id);
        if (element && element.getBoundingClientRect().top - NAV_OFFSET <= 0) {
          current = link.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    setActive(id);

    if (onNavigate) {
      onNavigate(id, id === 'home' ? 'services' : id === 'clients' ? 'about' : id);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET + 20;
      window.scrollTo({ top: id === 'home' ? 0 : top, behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`t360-header ${scrolled ? 't360-scrolled' : ''}`}>
      <div className="t360-bar">
        <a href="#home" className="t360-brand" onClick={(event) => go(event, 'home')}>
          {logoSrc && <img src={logoSrc} alt="Thiran360AI logo" className="t360-logo" />}
          <span className="t360-name">THIRAN360AI</span>
        </a>

        <nav className="t360-pill" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`t360-link ${active === link.id ? 't360-active' : ''}`}
              onClick={(event) => go(event, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="t360-cta" onClick={(event) => go(event, 'contact')}>
          <span>Get Quote</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <button
          type="button"
          className={`t360-burger ${open ? 't360-burger-open' : ''}`}
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`t360-mobile ${open ? 't360-mobile-open' : ''}`}>
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`t360-mlink ${active === link.id ? 't360-active' : ''}`}
            onClick={(event) => go(event, link.id)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="t360-cta t360-cta-mobile"
          onClick={(event) => go(event, 'contact')}
        >
          <span>Get Quote</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}
