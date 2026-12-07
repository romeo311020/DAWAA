import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { Field } from '../../shared/components/Field';
import { Button } from '../../shared/components/Button';
import { AuthShell } from './AuthShell';
import { GuestOnly } from './GuestOnly';
import { registerWithEmail } from './authService';
import { authErrorMessage } from './authErrors';
import { validateEmail, validateName, validatePassword } from './validators';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const next = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: form.confirm === form.password ? '' : 'كلمتا المرور غير متطابقتين.',
    };
    setErrors(next);
    setFormError('');
    if (Object.values(next).some(Boolean)) return;

    setBusy(true);
    try {
      await registerWithEmail(form);
    } catch (err) {
      setFormError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <GuestOnly>
      <AuthShell title={ar.auth.register} subtitle="ابحث عن الدواء واعرف أين يتوفر بأفضل سعر">
        <form className="auth__form" onSubmit={onSubmit} noValidate>
          <Field label={ar.auth.name} autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
          <Field label={ar.auth.email} type="email" autoComplete="email" dir="ltr"
            value={form.email} onChange={set('email')} error={errors.email} />
          <Field label={ar.auth.password} type="password" autoComplete="new-password" dir="ltr"
            value={form.password} onChange={set('password')} error={errors.password} />
          <Field label="تأكيد كلمة المرور" type="password" autoComplete="new-password" dir="ltr"
            value={form.confirm} onChange={set('confirm')} error={errors.confirm} />
          {formError && <div className="auth__alert" role="alert">{formError}</div>}
          <Button type="submit" block disabled={busy}>{busy ? 'جارٍ إنشاء الحساب…' : ar.auth.register}</Button>
        </form>
        <div className="auth__links">
          <span className="muted">لديك حساب بالفعل؟</span>
          <Link to="/login">{ar.auth.login}</Link>
        </div>
        <div className="auth__links">
          <span className="muted">صاحب صيدلية؟</span>
          <Link to="/join-pharmacy">قدّم طلب انضمام بعد التسجيل</Link>
        </div>
      </AuthShell>
    </GuestOnly>
  );
}
