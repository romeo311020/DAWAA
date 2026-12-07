// تعيين أول مدير للمنصة بكود إعداد سري، من صفحة admin.html، بدون سكربت أو Service Account.
//
// الأمان:
//  - الكود يُحفظ في Firebase Secrets باسم ADMIN_SETUP_CODE ولا يظهر في الكود ولا في الواجهة.
//  - تعمل الدالة مرة واحدة فقط: بعد أول نجاح تُغلق نهائيًا (system_private/bootstrap.done = true).
//  - بعد 5 محاولات خاطئة تُقفل حتى يُصفَّر العداد يدويًا من Firebase Console.
//  - تشترط حسابًا موثّقًا (هاتف أو بريد موثّق) وتقارن الكود بزمن ثابت.
//  - الحالة محفوظة في system_private (لا توجد قاعدة تسمح للعميل بقراءتها أو كتابتها).
const crypto = require('crypto');
const { onCall } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const { REGION } = require('../utils/config');
const { requireAuth, str, HttpsError } = require('../utils/guards');
const { auth, db, FieldValue } = require('../utils/admin');
const { writeAudit } = require('../utils/audit');

const ADMIN_SETUP_CODE = defineSecret('ADMIN_SETUP_CODE');
const MAX_ATTEMPTS = 5;

function sameSecret(input, secret) {
  const a = crypto.createHash('sha256').update(String(input)).digest();
  const b = crypto.createHash('sha256').update(String(secret)).digest();
  return crypto.timingSafeEqual(a, b);
}

exports.bootstrapAdmin = onCall({ region: REGION, secrets: [ADMIN_SETUP_CODE] }, async (request) => {
  const caller = requireAuth(request);
  const verified = Boolean(caller.token.phone_number) || caller.token.email_verified === true;
  if (!verified) throw new HttpsError('permission-denied', 'يلزم حساب موثّق برقم هاتف أو بريد موثّق.');

  const code = str(request.data?.code, 'code', 8, 200);
  const ref = db().collection('system_private').doc('bootstrap');

  const outcome = await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const state = snap.exists ? snap.data() : {};
    if (state.done) return 'closed';
    if ((state.attempts || 0) >= MAX_ATTEMPTS) return 'locked';

    if (!sameSecret(code, ADMIN_SETUP_CODE.value())) {
      tx.set(ref, { attempts: (state.attempts || 0) + 1, lastAttemptUid: caller.uid, lastAttemptAt: FieldValue.serverTimestamp() }, { merge: true });
      return 'bad';
    }
    tx.set(ref, { done: true, adminUid: caller.uid, doneAt: FieldValue.serverTimestamp() }, { merge: true });
    return 'ok';
  });

  if (outcome === 'closed') throw new HttpsError('failed-precondition', 'الإعداد الأولي مكتمل بالفعل ولا يمكن تكراره.');
  if (outcome === 'locked') throw new HttpsError('resource-exhausted', 'تم إيقاف المحاولات بعد تكرار الخطأ. تواصل مع مسؤول قاعدة البيانات.');
  if (outcome === 'bad') throw new HttpsError('permission-denied', 'كود الإعداد غير صحيح.');

  try {
    const user = await auth().getUser(caller.uid);
    const previous = user.customClaims?.role || null;
    await auth().setCustomUserClaims(caller.uid, { ...(user.customClaims || {}), role: 'admin' });
    await db().collection('users').doc(caller.uid).set({ role: 'admin' }, { merge: true });
    await writeAudit({
      actorUid: caller.uid, action: 'admin.bootstrap', targetType: 'user', targetId: caller.uid,
      before: { role: previous }, after: { role: 'admin' },
    });
  } catch (err) {
    // فشل منح الدور: أعد فتح الإعداد كي لا يضيع
    await ref.set({ done: false, doneAt: FieldValue.delete(), adminUid: FieldValue.delete() }, { merge: true });
    throw new HttpsError('internal', 'تعذّر تعيين الدور. أعد المحاولة.');
  }

  return { ok: true };
});
