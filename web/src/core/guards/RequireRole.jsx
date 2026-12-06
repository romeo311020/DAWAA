import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../auth/authStore';
import { ar } from '../i18n/ar';
import { Skeleton } from '../../shared/components/Skeleton';

/**
 * يحمي مجموعة مسارات حسب الدور.
 * - غير مسجّل → صفحة الدخول
 * - دور غير مناسب → صفحة "غير مصرّح"
 * تذكير: هذا الحارس لتجربة المستخدم فقط، والفرض الحقيقي في Security Rules.
 */
export function RequireRole({ allow, children }) {
  const { user, role, loading } = useAuthStore();
  const location = useLocation();

  if (loading) {
    return (
      <div className="center-state" aria-busy="true">
        <Skeleton style={{ width: 180, height: 20 }} />
        <span className="muted">{ar.guard.loading}</span>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (!allow.includes(role)) return <Navigate to="/forbidden" replace />;

  return children;
}
