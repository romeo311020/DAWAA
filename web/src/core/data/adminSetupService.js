import { httpsCallable } from 'firebase/functions';
import { auth, functions } from '../firebase';

/** تعيين أول مدير بكود الإعداد السري (دالة bootstrapAdmin). تنجح مرة واحدة في عمر المشروع. */
export async function claimFirstAdmin(code) {
  await httpsCallable(functions, 'bootstrapAdmin')({ code: code.trim() });
  // تحديث التوكن ليحمل الدور الجديد فورًا
  await auth.currentUser.getIdToken(true);
}

const MESSAGES = {
  'functions/permission-denied': 'كود الإعداد غير صحيح، أو حسابك غير موثّق.',
  'functions/failed-precondition': 'الإعداد الأولي مكتمل بالفعل. اطلب من مدير حالي أن يمنحك الصلاحية.',
  'functions/resource-exhausted': 'تم إيقاف المحاولات بعد تكرار الخطأ. تواصل مع مسؤول قاعدة البيانات.',
  'functions/unauthenticated': 'سجّل الدخول أولًا.',
  'functions/invalid-argument': 'أدخل الكود كاملًا (8 أحرف على الأقل).',
  'functions/not-found': 'دالة الإعداد غير منشورة بعد. اطلب من مسؤول قاعدة البيانات نشر الدوال.',
};

export const setupErrorMessage = (err) => MESSAGES[err?.code] || 'تعذّر إكمال العملية. حاول مرة أخرى.';
