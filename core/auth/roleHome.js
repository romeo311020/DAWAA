import { ROLES } from './authStore';

/** الصفحة الرئيسية لكل دور بعد تسجيل الدخول. */
export function roleHome(role) {
  if (role === ROLES.ADMIN) return '/admin';
  if (role === ROLES.PHARMACY) return '/pharmacy';
  return '/';
}
