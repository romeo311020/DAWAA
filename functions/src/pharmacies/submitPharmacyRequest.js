// عميل مسجّل يقدّم طلب انضمام كصيدلية. تبقى حالته customer حتى موافقة الإدارة.
// قبل الاستدعاء: يرفع صورة الرخصة إلى pharmacy_licenses/{uid}/... من الـ frontend.
const { onCall } = require('firebase-functions/v2/https');
const { REGION } = require('../utils/config');
const { requireAuth, str, HttpsError } = require('../utils/guards');
const { db, FieldValue } = require('../utils/admin');

exports.submitPharmacyRequest = onCall({ region: REGION }, async (request) => {
  const auth = requireAuth(request);
  if (auth.token.role && auth.token.role !== 'customer') {
    throw new HttpsError('failed-precondition', 'هذا الحساب لا يمكنه تقديم طلب صيدلية.');
  }
  const d = request.data || {};

  const name = str(d.name, 'name', 2, 80);
  const phone = str(d.phone, 'phone', 7, 20);
  const licenseNumber = str(d.licenseNumber, 'licenseNumber', 3, 40);
  const governorate = str(d.governorate, 'governorate', 2, 40);
  const city = str(d.city, 'city', 2, 60);
  const street = str(d.street, 'street', 2, 120);
  const licenseImagePath = str(d.licenseImagePath, 'licenseImagePath', 10, 300);
  // رابط مكان الصيدلية على الخريطة: يجب أن يكون http(s) فقط
  const mapUrl = str(d.mapUrl, 'mapUrl', 8, 500);
  if (!/^https?:\/\/\S+$/i.test(mapUrl)) {
    throw new HttpsError('invalid-argument', 'رابط مكان الصيدلية غير صالح.');
  }

  // مسار الرخصة يجب أن يكون تحت مجلد هذا المستخدم فقط
  if (!licenseImagePath.startsWith(`pharmacy_licenses/${auth.uid}/`) || licenseImagePath.includes('..')) {
    throw new HttpsError('invalid-argument', 'مسار صورة الرخصة غير صالح.');
  }

  let geo = null;
  if (d.lat != null && d.lng != null) {
    if (typeof d.lat !== 'number' || typeof d.lng !== 'number' || Math.abs(d.lat) > 90 || Math.abs(d.lng) > 180) {
      throw new HttpsError('invalid-argument', 'الإحداثيات غير صالحة.');
    }
    geo = { lat: d.lat, lng: d.lng };
  }

  // طلب نشط واحد فقط لكل مستخدم
  const existing = await db().collection('pharmacy_private')
    .where('ownerUid', '==', auth.uid)
    .where('status', 'in', ['pending', 'approved', 'suspended'])
    .limit(1).get();
  if (!existing.empty) throw new HttpsError('already-exists', 'لديك طلب صيدلية قائم بالفعل.');

  const ref = db().collection('pharmacies').doc();
  const now = FieldValue.serverTimestamp();
  const batch = db().batch();
  batch.set(ref, {
    name, phone, mapUrl, status: 'pending',
    address: { governorate, city, street, geo },
    workingHours: null, description: null, imageUrl: null,
    createdAt: now, updatedAt: now,
  });
  batch.set(db().collection('pharmacy_private').doc(ref.id), {
    ownerUid: auth.uid, licenseNumber, licenseImagePath,
    status: 'pending', rejectionReason: null, reviewedBy: null, reviewedAt: null, createdAt: now,
  });
  await batch.commit();

  return { pharmacyId: ref.id, status: 'pending' };
});
