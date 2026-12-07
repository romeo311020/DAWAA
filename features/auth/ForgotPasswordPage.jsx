import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Field } from '../../shared/components/Field';
import { Button } from '../../shared/components/Button';
import { AuthShell } from './AuthShell';
import { requestPasswordReset } from './authService';
import { authErrorMessage } from './authErrors';
import { validateEmail } from './validators';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const v = validateEmail(email);
    setError(v);
    if (v) return;

    setBusy(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      // لا نكشف هل البريد مسجّل أم لا
      if (err?.code === 'auth/user-not-found') setSent(true);
      else setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell title="استعادة كلمة المرور" subtitle="سنرسل لك رابطًا لإعادة تعيينها">
      {sent ? (
        <div className="auth__alert auth__ok" role="status">
          إن كان البريد مسجّلًا لدينا فقد أرسلنا إليه رابط إعادة التعيين. تحقق من صندوق الوارد.
        </div>
      ) : (
        <form className="auth__form" onSubmit={onSubmit} noValidate>
          <Field label="البريد الإلكتروني" type="email" dir="ltr" value={email}
            onChange={(e) => setEmail(e.target.value)} error={error} />
          <Button type="submit" block disabled={busy}>{busy ? 'جارٍ الإرسال…' : 'إرسال الرابط'}</Button>
        </form>
      )}
      <div className="auth__links"><Link to="/login">العودة لتسجيل الدخول</Link></div>
    </AuthShell>
  );
}
