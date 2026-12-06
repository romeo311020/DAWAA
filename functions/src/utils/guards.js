// فحوصات الصلاحيات على الخادم. أي دالة حساسة تبدأ بها.
const { HttpsError } = require('firebase-functions/v2/https');

function requireAuth(request) {
  if (!request.auth) throw new HttpsError('unauthenticated', 'يجب تسجيل الدخول.');
  return request.auth;
}

function requireAdmin(request) {
  const a = requireAuth(request);
  if (a.token.role !== 'admin') throw new HttpsError('permission-denied', 'هذه العملية للإدارة فقط.');
  return a;
}

/** يتحقق من نص مدخل ويعيده مقصوصًا. */
function str(value, field, min, max) {
  if (typeof value !== 'string') throw new HttpsError('invalid-argument', `الحقل غير صالح: ${field}`);
  const v = value.trim();
  if (v.length < min || v.length > max) throw new HttpsError('invalid-argument', `الحقل غير صالح: ${field}`);
  return v;
}

module.exports = { requireAuth, requireAdmin, str, HttpsError };
