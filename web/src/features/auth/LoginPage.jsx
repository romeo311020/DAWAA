import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { AuthShell } from './AuthShell';
import { GuestOnly } from './GuestOnly';
import { SocialAuthButtons } from './SocialAuthButtons';
import { PhoneAuthForm } from './PhoneAuthForm';

export default function LoginPage() {
  return (
    <GuestOnly>
      <AuthShell title={ar.auth.login} subtitle="أهلًا بعودتك">
        <PhoneAuthForm mode="login" />
        <SocialAuthButtons />
        <div className="auth__links">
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
