import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared/styles/index.css';
import './core/theme/themeStore';
import { lockZoom } from './core/utils/lockZoom';
import { startAuthListener } from './core/auth/authStore';
import AdminEntry from './features/admin-entry/AdminEntry';

// صفحة admin.html: نقطة دخول مستقلة للإدارة (بدون Router).
lockZoom();
startAuthListener();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdminEntry />
  </StrictMode>,
);
