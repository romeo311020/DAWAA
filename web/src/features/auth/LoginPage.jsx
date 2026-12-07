import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { Field } from '../../shared/components/Field';
import { Button } from '../../shared/components/Button';
import { AuthShell } from './AuthShell';
import { GuestOnly } from './GuestOnly';
import { loginWithEmail } from './authService';
import { authErrorMessage } from './authErrors';
import { validateEmail } from './validators';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const next = { email: validateEmail(email), password: password ? '' : 'أدخل كلمة المرور.' };
    setErrors(next);
    setFormError('');
    if (next.email || next.password) return;

    setBusy(true);
    try {
      await loginWithEmail(email, password); // GuestOnly يحوّل المستخدم بعد نجاح الدخول
    } catch (err) {
      setFormError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <GuestOnly>
      <AuthShell title={ar.auth.login} subtitle="أهلًا بعودتك">
        <form className="auth__form" onSubmit={onSubmit} noValidate>
          <Field label={ar.auth.email} type="email" autoComplete="email" dir="ltr"
            value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Field label={ar.auth.password} type="password" autoComplete="current-password" dir="ltr"
            value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
          {formError && <div className="auth__alert" role="alert">{formError}</div>}
          <Button type="submit" block disabled={busy}>{busy ? 'جارٍ الدخول…' : ar.auth.login}</Button>
        </form>
        <div className="auth__links">
          <Link to="/forgot-password">نسيت كلمة المرور؟</Link>
          <Link to="/register">إنشاء حساب جديد</Link>
        </div>
        <div className="auth__links">
          <span className="muted">صاحب صيدلية؟</span>
          <Link to="/join-pharmacy">قدّم طلب انضمام</Link>
        </div>
      </AuthShell>
    </GuestOnly>
  );
}
