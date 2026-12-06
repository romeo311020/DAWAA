import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../core/auth/authStore';
import { roleHome } from '../../core/auth/roleHome';

/** يمنع المسجّل دخوله من رؤية صفحات الدخول/التسجيل ويحوّله لصفحته حسب الدور. */
export function GuestOnly({ children }) {
  const { user, role, loading } = useAuthStore();
  const location = useLocation();
  if (loading) return null;
  if (user) return <Navigate to={location.state?.from?.pathname || roleHome(role)} replace />;
  return children;
}
