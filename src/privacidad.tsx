import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Privacidad } from './pages/Privacidad';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Privacidad />
  </StrictMode>,
);
