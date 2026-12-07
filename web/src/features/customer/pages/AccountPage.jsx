import { Link, useNavigate } from 'react-router-dom';
import { ar } from '../../../core/i18n/ar';
import { useAuthStore } from '../../../core/auth/authStore';
import { useThemeStore } from '../../../core/theme/themeStore';
import { Button } from '../../../shared/components/Button';
import { Card } from '../../../shared/components/Card';
import { CenterState } from '../../../shared/components/CenterState';
import { Icon } from '../../../shared/icons/Icon';
import './AccountPage.css';

/** حسابي: للزائر دعوة للدخول، وللمسجّل بياناته وإعدادات المظهر وتسجيل الخروج. */
export default function AccountPage() {
  const { user, role, logout } = useAuthStore();
  const { theme, toggle } = useThemeStore();
  const navigate = useNavigate();
  const developersEntry = (
    <Link to="/developers" className="acc__developers-entry">
      <span className="acc__developers-icon"><Icon name="users" size={22} /></span>
      <span className="acc__developers-copy">
        <strong>{ar.credits.pageLink}</strong>
        <span>{ar.credits.pageHint}</span>
      </span>
      <Icon name="chevron-left" size={20} />
    </Link>
  );

  if (!user) {
    return (
      <div className="acc acc--guest">
        <CenterState title="أهلًا بك في دوائي" icon="user">
          <p className="muted">سجّل الدخول لحفظ طلباتك ومتابعتها.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <Link to="/login" className="btn btn--primary">{ar.auth.login}</Link>
            <Link to="/register" className="btn btn--ghost">{ar.auth.register}</Link>
          </div>
        </CenterState>
        {developersEntry}
      </div>
    );
  }

  const exit = async () => { await logout(); navigate('/login', { replace: true }); };

  return (
    <div className="acc">
      <Card className="acc__card">
        <span className="acc__avatar"><Icon name="user" size={32} /></span>
        <div>
          <h2>{user.displayName || 'مستخدم دوائي'}</h2>
          <p className="muted" dir="ltr" style={{ textAlign: 'start' }}>{user.phoneNumber || user.email}</p>
        </div>
      </Card>

      <Card className="acc__list">
        <button className="acc__row" onClick={toggle}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          <span>{theme === 'dark' ? ar.theme.toLight : ar.theme.toDark}</span>
        </button>
        {role === 'customer' || !role ? <Link className="acc__row" to="/join-pharmacy"><Icon name="pharmacy" /> هل تملك صيدلية؟ قدّم طلب انضمام</Link> : null}
        {role === 'pharmacy' && <Link className="acc__row" to="/pharmacy"><Icon name="pharmacy" /> {ar.pharmacy.panel}</Link>}
        {role === 'admin' && <Link className="acc__row" to="/admin"><Icon name="shield" /> {ar.admin.panel}</Link>}
        <button className="acc__row acc__row--danger" onClick={exit}><Icon name="logout" /> {ar.auth.logout}</button>
      </Card>
      {developersEntry}
    </div>
  );
}
