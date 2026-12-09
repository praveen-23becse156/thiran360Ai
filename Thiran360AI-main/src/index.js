import { createRoot } from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Navbar from './components/Navbar';

const navbarRoot = document.getElementById('navbar-root');

if (!navbarRoot) {
  throw new Error('Navbar mount point #navbar-root was not found.');
}

createRoot(navbarRoot).render(<Navbar logoSrc="/Thiran360Ai.png" />);

reportWebVitals();
