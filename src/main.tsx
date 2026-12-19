import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { installPressGlow } from './lib/glow';
import { installScrollLight } from './lib/scrollLight';
import './styles/tokens.css';
import './styles/app.css';

installPressGlow();
installScrollLight();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
