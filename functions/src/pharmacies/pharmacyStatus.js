// منطق مشترك لتغيير حالة الصيدلية (موافقة / رفض / إيقاف / إعادة تفعيل).
// كل تغيير: تحديث الوثيقتين + Custom Claims للمالك + إخفاء المخزون + إشعار + سجل تدقيق.
const { auth, db, FieldValue } = require('../utils/admin');
const { writeAudit } = require('../utils/audit');
const { notify } = require('../utils/notify');
const { setInventoryVisibility } = require('../utils/inventoryVisibility');
const { HttpsError } = require('../utils/guards');

const TRANSITIONS = {
  approve: { from: ['pending'], to: 'approved' },
  reject: { from: ['pending'], to: 'rejected' },
  suspend: { from: ['approved'], to: 'suspended' },
  reactivate: { from: ['suspended'], to: 'approved' },
};

const MESSAGES = {
  approved: ['تمت الموافقة على صيدليتك', 'يمكنك الآن إدارة المخزون والطلبات. سجّل الخروج ثم الدخول لتفعيل الصلاحيات.'],
  rejected: ['تم رفض طلب الصيدلية', null],
  suspended: ['تم إيقاف حساب الصيدلية', 'تواصل مع الإدارة لمعرفة السبب.'],
};

async function changePharmacyStatus({ action, pharmacyId, actorUid, reason = null }) {
  const rule = TRANSITIONS[action];
  const pubRef = db().collection('pharmacies').doc(pharmacyId);
  const privRef = db().collection('pharmacy_private').doc(pharmacyId);
  const [pub, priv] = await Promise.all([pubRef.get(), privRef.get()]);
  if (!pub.exists || !priv.exists) throw new HttpsError('not-found', 'الصيدلية غير موجودة.');

  const before = pub.data().status;
  if (!rule.from.includes(before)) {
    throw new HttpsError('failed-precondition', `لا يمكن تنفيذ هذا الإجراء والحالة الحالية: ${before}`);
  }

  const ownerUid = priv.data().ownerUid;
  const owner = await auth().getUser(ownerUid);
  const ownerClaims = owner.customClaims || {};
  if (ownerClaims.role === 'admin') {
    throw new HttpsError('failed-precondition', 'لا يمكن تغيير صلاحيات حساب مدير.');
  }

  // 1) الحالة في الوثيقتين (قبل الـ claims حتى لا تُمنح صلاحية دون سجل)
  const batch = db().batch();
  batch.update(pubRef, { status: rule.to, updatedAt: FieldValue.serverTimestamp() });
  batch.update(privRef, {
    status: rule.to,
    rejectionReason: action === 'reject' ? reason : null,
    reviewedBy: actorUid,
    reviewedAt: FieldValue.serverTimestamp(),
  });
  await batch.commit();

  // 2) الصلاحيات: pharmacy فقط عندما تكون الصيدلية approved
  const active = rule.to === 'approved';
  const claims = { ...ownerClaims };
  if (active) { claims.role = 'pharmacy'; claims.pharmacyId = pharmacyId; }
  else { claims.role = 'customer'; delete claims.pharmacyId; }
  await auth().setCustomUserClaims(ownerUid, claims);
  await db().collection('users').doc(ownerUid).set({ role: claims.role }, { merge: true });
  if (before === 'approved' && !active) await auth().revokeRefreshTokens(ownerUid); // إنهاء الجلسات القديمة فورًا

  // 3) ظهور المخزون في البحث
  if (action === 'suspend') await setInventoryVisibility(pharmacyId, false);
  if (action === 'reactivate') await setInventoryVisibility(pharmacyId, true);

  // 4) إشعار + تدقيق
  const msg = MESSAGES[rule.to];
  if (msg) {
    await notify({
      toUid: ownerUid, type: `pharmacy.${rule.to}`, title: msg[0],
      body: rule.to === 'rejected' ? (reason || 'لم يستوفِ الطلب الشروط.') : msg[1], refId: pharmacyId,
    });
  }
  await writeAudit({
    actorUid, action: `pharmacy.${action}`, targetType: 'pharmacy', targetId: pharmacyId,
    before: { status: before }, after: { status: rule.to, reason },
  });

  return { pharmacyId, status: rule.to };
}

module.exports = { changePharmacyStatus };
