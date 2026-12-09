import { useEffect, useState } from 'react';
import './Navbar.css';

const LINKS = [
  { label: 'Home', id: 'home', tab: 'services' },
  { label: 'Services', id: 'services' },
  { label: 'Products', id: 'products' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' }
];

export default function Navbar({ logoSrc = '/Thiran360Ai.png', activeId = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(activeId);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = 'home';
      LINKS.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < 140) current = id;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (event, id, tab = id) => {
    event.preventDefault();
    setOpen(false);
    setActive(id);

    if (onNavigate) {
      onNavigate(id, tab);
      return;
    }

    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`t360-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="t360-nav">
        <a className="t360-brand" href="#home" onClick={(event) => goTo(event, 'home', 'services')}>
          <img src={logoSrc} alt="Thiran360AI logo" />
          <span className="t360-brand-text">THIRAN360AI</span>
        </a>

        <nav className={`t360-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map(({ label, id, tab }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={(event) => goTo(event, id, tab || id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="t360-quote" href="#contact" onClick={(event) => goTo(event, 'contact')}>
          Get Quote <span className="t360-arrow">→</span>
        </a>

        <button
          type="button"
          className="t360-burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
