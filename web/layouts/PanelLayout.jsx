import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ar } from '../core/i18n/ar';
import { useAuthStore } from '../core/auth/authStore';
import { Brand } from '../shared/components/Brand';
import { ThemeToggle } from '../shared/components/ThemeToggle';
import { Button } from '../shared/components/Button';
import { SiteFooter } from '../shared/components/SiteFooter';
import { Icon } from '../shared/icons/Icon';
import './PanelLayout.css';

/**
 * تخطيط مشترك للوحتين (الإدارة والصيدلية).
 * variant يحدد الهوية البصرية: "admin" | "pharmacy".
 * كل رابط: { to, label, icon (اسم أيقونة), end }
 */
export function PanelLayout({ variant, title, links }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={`panel panel--${variant}`}>
      {open && <div className="panel__scrim" onClick={() => setOpen(false)} />}

      <aside className={`panel__side on-bar ${open ? 'open' : ''}`}>
        <Brand title={title} />

        <nav className="panel__nav" aria-label={title}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="panel__link" onClick={() => setOpen(false)}>
              <Icon name={l.icon} size={20} />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="panel__foot">
          <span className="panel__email">{user?.email}</span>
          <Button variant="ghost" onClick={handleLogout}>
            <Icon name="logout" size={18} />
            {ar.auth.logout}
          </Button>
        </div>
      </aside>

      <div className="panel__content">
        <header className="panel__head">
          <Button variant="ghost" icon className="panel__burger" onClick={() => setOpen(true)} aria-label="القائمة">
            <Icon name="menu" />
          </Button>
          <strong>{title}</strong>
          <ThemeToggle />
        </header>
        <main className="panel__body page-enter">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
