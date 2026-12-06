// الأدمن يوقف أو يفعّل حساب مستخدم. لا يمكن إيقاف النفس ولا مدير آخر.
const { onCall } = require('firebase-functions/v2/https');
const { REGION } = require('../utils/config');
const { requireAdmin, str, HttpsError } = require('../utils/guards');
const { auth, db, FieldValue } = require('../utils/admin');
const { writeAudit } = require('../utils/audit');

exports.setUserStatus = onCall({ region: REGION }, async (request) => {
  const admin = requireAdmin(request);
  const uid = str(request.data?.uid, 'uid', 5, 128);
  const status = request.data?.status;
  if (!['active', 'suspended'].includes(status)) throw new HttpsError('invalid-argument', 'حالة غير صالحة.');
  if (uid === admin.uid) throw new HttpsError('failed-precondition', 'لا يمكنك تغيير حالة حسابك.');

  const target = await auth().getUser(uid).catch(() => null);
  if (!target) throw new HttpsError('not-found', 'المستخدم غير موجود.');
  if (target.customClaims?.role === 'admin') throw new HttpsError('failed-precondition', 'لا يمكن إيقاف حساب مدير.');

  const suspended = status === 'suspended';
  await auth().updateUser(uid, { disabled: suspended });
  if (suspended) await auth().revokeRefreshTokens(uid);
  await db().collection('users').doc(uid).set({ status, statusUpdatedAt: FieldValue.serverTimestamp() }, { merge: true });

  await writeAudit({
    actorUid: admin.uid, action: suspended ? 'user.suspend' : 'user.activate',
    targetType: 'user', targetId: uid, before: { disabled: target.disabled }, after: { status },
  });
  return { uid, status };
});
