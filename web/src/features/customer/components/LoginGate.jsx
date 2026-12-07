import { Link, useLocation } from 'react-router-dom';
import { CenterState } from '../../../shared/components/CenterState';

/** يظهر للزائر غير المسجّل بدل بيانات الأدوية والصيدليات (القواعد تشترط تسجيل الدخول). */
export function LoginGate() {
  const location = useLocation();
  return (
    <CenterState title="سجّل الدخول لعرض الأدوية والصيدليات" icon="user">
      <p className="muted" style={{ maxWidth: 420 }}>أنشئ حسابًا مجانيًا لتبحث عن دوائك وتعرف أقرب صيدلية يتوفر فيها وبأي سعر.</p>
      <div className="row" style={{ justifyContent: 'center' }}>
        <Link to="/login" state={{ from: location }} className="btn btn--primary">تسجيل الدخول</Link>
        <Link to="/register" className="btn btn--ghost">إنشاء حساب</Link>
      </div>
    </CenterState>
  );
}
