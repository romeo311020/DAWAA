import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared/styles/index.css';
import './core/theme/themeStore';
import App from './app/App';
import { lockZoom } from './core/utils/lockZoom';

lockZoom();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
