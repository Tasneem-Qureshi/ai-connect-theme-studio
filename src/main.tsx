import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@tensorpass/aiconnect-react/styles.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/studio.css';
import { App } from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
