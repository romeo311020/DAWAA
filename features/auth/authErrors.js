/** تحويل أكواد أخطاء Firebase Auth إلى رسائل عربية واضحة (بدون كشف تفاصيل حساسة). */
const MESSAGES = {
  'auth/invalid-email': 'البريد الإلكتروني غير صالح.',
  'auth/missing-password': 'أدخل كلمة المرور.',
  'auth/weak-password': 'كلمة المرور ضعيفة، استخدم 8 أحرف على الأقل.',
  'auth/email-already-in-use': 'هذا البريد مسجّل بالفعل، جرّب تسجيل الدخول.',
  // رسالة واحدة لحالتي "المستخدم غير موجود" و"كلمة المرور خاطئة" حتى لا يُكشف وجود الحساب
  'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة.',
  'auth/user-not-found': 'البريد أو كلمة المرور غير صحيحة.',
  'auth/wrong-password': 'البريد أو كلمة المرور غير صحيحة.',
  'auth/user-disabled': 'تم إيقاف هذا الحساب. تواصل مع الإدارة.',
  'auth/too-many-requests': 'محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.',
  'app/not-configured': 'الخدمة غير متاحة حاليًا: لم يتم ربط قاعدة البيانات بعد.',
  'auth/network-request-failed': 'تعذّر الاتصال بالإنترنت.',
};

export function authErrorMessage(error) {
  return MESSAGES[error?.code] || 'حدث خطأ غير متوقع، أعد المحاولة.';
}
