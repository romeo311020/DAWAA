const { onCall } = require('firebase-functions/v2/https');
const { REGION } = require('../utils/config');
const { requireAdmin, str } = require('../utils/guards');
const { changePharmacyStatus } = require('./pharmacyStatus');

/** الأدمن يرفض طلب انضمام مع ذكر السبب (إلزامي). */
exports.rejectPharmacy = onCall({ region: REGION }, async (request) => {
  const admin = requireAdmin(request);
  const pharmacyId = str(request.data?.pharmacyId, 'pharmacyId', 5, 40);
  const reason = str(request.data?.reason, 'reason', 3, 300);
  return changePharmacyStatus({ action: 'reject', pharmacyId, actorUid: admin.uid, reason });
});
