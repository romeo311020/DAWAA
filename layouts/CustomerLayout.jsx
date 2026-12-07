import { NavLink, Outlet, Link } from 'react-router-dom';
import { ar } from '../core/i18n/ar';
import { useAuthStore } from '../core/auth/authStore';
import { useCartStore } from '../core/cart/cartStore';
import { Brand } from '../shared/components/Brand';
import { ThemeToggle } from '../shared/components/ThemeToggle';
import { Notice } from '../shared/components/Notice';
import { SiteFooter } from '../shared/components/SiteFooter';
import { Icon } from '../shared/icons/Icon';
import './CustomerLayout.css';

const TABS = [
  { to: '/', label: ar.nav.medicines, icon: 'pill', end: true },
  { to: '/nearby', label: ar.nav.nearby, icon: 'pin' },
  { to: '/cart', label: ar.nav.cart, icon: 'cart', cart: true },
  { to: '/categories', label: ar.nav.categories, icon: 'grid' },
  { to: '/account', label: ar.nav.account, icon: 'user' },
];

/** تخطيط تطبيق العميل: الأقسام الأربعة الرئيسية + التنبيه الطبي + الفوتر. */
export function CustomerLayout() {
  const user = useAuthStore((s) => s.user);
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));

  return (
    <div className="cust">
      <header className="cust__top on-bar">
        <Brand title={ar.appName} to="/" />

        <nav className="tabs" aria-label="التنقل الرئيسي">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.end} className="tab">
              <span className="tab__icon">
                <Icon name={t.icon} size={22} />
                {t.cart && count > 0 && <span className="tab__count num">{count}</span>}
              </span>
              <span>{t.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="cust__actions">
          <ThemeToggle />
          {!user && <Link to="/login" className="btn btn--accent">{ar.auth.login}</Link>}
        </div>
      </header>

      <main className="cust__main container page-enter">
        <Outlet />
        <Notice style={{ marginBlockStart: 32 }}>{ar.medicalDisclaimer}</Notice>
      </main>

      <SiteFooter />
    </div>
  );
}
