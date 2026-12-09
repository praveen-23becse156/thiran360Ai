import { createRoot } from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Navbar from './components/Navbar';

const LOGO_SRC = '/Thiran360Ai.png';
const navbarRoot = document.getElementById('navbar-root');

if (!navbarRoot) {
  throw new Error('Navbar mount point #navbar-root was not found.');
}

createRoot(navbarRoot).render(<Navbar logoSrc={LOGO_SRC} />);
reportWebVitals();
