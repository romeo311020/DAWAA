import { NavLink, Outlet, Link } from 'react-router-dom';
import { ar } from '../core/i18n/ar';
import { useAuthStore } from '../core/auth/authStore';
import { Brand } from '../shared/components/Brand';
import { ThemeToggle } from '../shared/components/ThemeToggle';
import { Notice } from '../shared/components/Notice';
import './CustomerLayout.css';

const TABS = [
  { to: '/', label: ar.nav.medicines, icon: '💊', end: true },
  { to: '/cart', label: ar.nav.cart, icon: '🛒' },
  { to: '/categories', label: ar.nav.categories, icon: '🗂️' },
  { to: '/account', label: ar.nav.account, icon: '👤' },
];

/** تخطيط تطبيق العميل: الأقسام الأربعة الرئيسية + التنبيه الطبي. */
export function CustomerLayout() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="cust">
      <header className="cust__top">
        <Brand title={ar.appName} to="/" />

        <nav className="tabs" aria-label="التنقل الرئيسي">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.end} className="tab">
              <span className="tab__icon" aria-hidden="true">{t.icon}</span>
              <span>{t.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="cust__actions">
          <ThemeToggle />
          {!user && <Link to="/login" className="btn btn--primary">{ar.auth.login}</Link>}
        </div>
      </header>

      <main className="cust__main container page-enter">
        <Outlet />
        <Notice style={{ marginBlockStart: 24 }}>{ar.medicalDisclaimer}</Notice>
      </main>
    </div>
  );
}
