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
  'auth/popup-blocked': 'المتصفح منع نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة ثم أعد المحاولة.',
  'auth/popup-closed-by-user': 'أُغلقت نافذة تسجيل الدخول قبل اكتمال العملية.',
  'auth/operation-not-allowed': 'طريقة التسجيل هذه غير مفعّلة بعد. تواصل مع إدارة المنصة.',
  'auth/unauthorized-domain': 'نطاق الموقع غير مضاف إلى النطاقات المسموحة في Firebase.',
  'auth/account-exists-with-different-credential': 'هذا البريد مرتبط بطريقة تسجيل أخرى. سجّل الدخول بالطريقة المستخدمة سابقًا.',
  'auth/invalid-phone-number': 'رقم الهاتف غير صحيح. أدخل رقمًا مصريًا صالحًا.',
  'auth/invalid-verification-code': 'رمز التحقق غير صحيح.',
  'auth/code-expired': 'انتهت صلاحية الرمز. أرسل رمزًا جديدًا وحاول مرة أخرى.',
  'auth/captcha-check-failed': 'تعذّر التحقق من المتصفح. أعد المحاولة.',
  'auth/quota-exceeded': 'تجاوز إرسال الرسائل الحد المسموح حاليًا. حاول لاحقًا.',
  'auth/billing-not-enabled': 'إرسال الرسائل غير متاح قبل تفعيل الفوترة في Firebase.',
  'auth/invalid-app-credential': 'تعذّر التحقق من التطبيق. تأكد من النطاقات وإعداد Phone في Firebase.',
  'app/not-configured': 'الخدمة غير متاحة حاليًا: لم يتم ربط قاعدة البيانات بعد.',
  'auth/network-request-failed': 'تعذّر الاتصال بالإنترنت.',
};

export function authErrorMessage(error) {
  return MESSAGES[error?.code] || 'حدث خطأ غير متوقع، أعد المحاولة.';
}
