import { createRoot } from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Navbar from './components/Navbar';
import ChatBot from './screens/Bot';

const LOGO_SRC = '/Thiran360Ai.png';
const navbarRoot = document.getElementById('navbar-root');
const chatbotRoot = document.getElementById('chatbot-root');

if (!navbarRoot) {
  throw new Error('Navbar mount point #navbar-root was not found.');
}

if (!chatbotRoot) {
  throw new Error('Chatbot mount point #chatbot-root was not found.');
}

createRoot(navbarRoot).render(<Navbar logoSrc={LOGO_SRC} />);
createRoot(chatbotRoot).render(<ChatBot />);
reportWebVitals();
