import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { AuthShell } from './AuthShell';
import { GuestOnly } from './GuestOnly';
import { SocialAuthButtons } from './SocialAuthButtons';
import { PhoneAuthForm } from './PhoneAuthForm';

export default function RegisterPage() {
  return (
    <GuestOnly>
      <AuthShell title={ar.auth.register} subtitle="ابحث عن الدواء واعرف أين يتوفر بأفضل سعر">
        <PhoneAuthForm mode="register" />
        <SocialAuthButtons />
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
