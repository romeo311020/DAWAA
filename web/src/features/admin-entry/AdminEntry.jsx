import { useEffect, useState } from 'react';
import { ar } from '../../core/i18n/ar';
import { isFirebaseConfigured } from '../../core/firebase';
import { ROLES, useAuthStore } from '../../core/auth/authStore';
import { claimFirstAdmin, setupErrorMessage } from '../../core/data/adminSetupService';
import { Brand } from '../../shared/components/Brand';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';
import { Field } from '../../shared/components/Field';
import { Notice } from '../../shared/components/Notice';
import { Skeleton } from '../../shared/components/Skeleton';
import { ThemeToggle } from '../../shared/components/ThemeToggle';
import { Icon } from '../../shared/icons/Icon';
import { PhoneAuthForm } from '../auth/PhoneAuthForm';
import { SocialAuthButtons } from '../auth/SocialAuthButtons';
import '../auth/AuthShell.css';
import './AdminEntry.css';

const panelUrl = `${import.meta.env.BASE_URL}admin`;
const siteUrl = import.meta.env.BASE_URL;

/**
 * admin.html: بوابة دخول الإدارة.
 *  - غير مسجّل  → دخول بالهاتف أو Google/Facebook
 *  - مدير       → تحويل للوحة الإدارة
 *  - مسجّل غير مدير → خانة كود الإعداد الأولي (تعمل مرة واحدة لأول مدير فقط)
 */
export default function AdminEntry() {
  const { user, role, loading, logout } = useAuthStore();
  const isAdmin = role === ROLES.ADMIN;

  useEffect(() => {
    if (user && isAdmin) {
      const t = setTimeout(() => window.location.replace(panelUrl), 900);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [user, isAdmin]);

  return (
    <div className="aentry on-bar-scope">
      <header className="aentry__top on-bar">
        <Brand title={ar.appName} />
        <div className="row">
          <a className="btn btn--ghost btn--sm" href={siteUrl}>الموقع</a>
          <ThemeToggle />
        </div>
      </header>

      <main className="aentry__main page-enter">
        <Card className="auth__card">
          <div className="aentry__head">
            <span className="aentry__icon"><Icon name="shield" size={28} /></span>
            <div>
              <h1>بوابة الإدارة</h1>
              <p className="muted">لأصحاب صلاحية الإدارة فقط</p>
            </div>
          </div>

          {!isFirebaseConfigured ? (
            <Notice icon="alert">لم يتم ربط Firebase بعد. أضف إعدادات المشروع ثم أعد المحاولة.</Notice>
          ) : loading ? (
            <Skeleton style={{ height: 120 }} />
          ) : !user ? (
            <SignedOut />
          ) : isAdmin ? (
            <Redirecting />
          ) : (
            <Setup user={user} onLogout={logout} />
          )}
        </Card>
      </main>

      <footer className="aentry__foot">
        <a href={ar.credits.profileUrl} target="_blank" rel="noopener noreferrer">{ar.credits.dev_ar}</a>
        <a href={ar.credits.profileUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{ar.credits.dev_en}</a>
        <a className="aentry__platform" href={ar.credits.profileUrl} target="_blank" rel="noopener noreferrer">{ar.credits.platform}</a>
      </footer>
    </div>
  );
}

function SignedOut() {
  return (
    <>
      <p>سجّل الدخول بحسابك. إن كنت أدمن فستنتقل للوحة الإدارة مباشرة.</p>
      <PhoneAuthForm mode="login" />
      <SocialAuthButtons />
    </>
  );
}

function Redirecting() {
  return (
    <div className="aentry__ok" role="status">
      <Icon name="check" size={30} />
      <strong>تم التحقق من صلاحيتك</strong>
      <span className="muted">جارٍ فتح لوحة الإدارة…</span>
      <a className="btn btn--primary" href={panelUrl}>فتح اللوحة الآن</a>
    </div>
  );
}

function Setup({ user, onLogout }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const who = user.phoneNumber || user.email || user.displayName || 'حسابك';

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (code.trim().length < 8) return setError('أدخل الكود كاملًا (8 أحرف على الأقل).');
    setBusy(true);
    try {
      await claimFirstAdmin(code);
    } catch (err) {
      setError(setupErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="aentry__who">
        <Icon name="user" size={18} />
        <span dir="ltr">{who}</span>
      </div>
      <Notice tone="info" icon="info">
        هذا الحساب ليس أدمن حاليًا. إن كنت أول مدير للمنصة فأدخل كود الإعداد الذي أعطاك إياه مسؤول قاعدة البيانات. يعمل الكود مرة واحدة فقط.
      </Notice>
      <form className="auth__form" onSubmit={submit} noValidate>
        <Field label="كود الإعداد الأولي" type="password" dir="ltr" autoComplete="off"
          value={code} onChange={(e) => setCode(e.target.value)} />
        {error && <div className="auth__alert" role="alert">{error}</div>}
        <Button type="submit" block disabled={busy}>{busy ? 'جارٍ التحقق…' : 'تفعيلي كأدمن'}</Button>
      </form>
      <Button variant="ghost" block onClick={onLogout}><Icon name="logout" size={18} /> تسجيل الخروج</Button>
    </>
  );
}
