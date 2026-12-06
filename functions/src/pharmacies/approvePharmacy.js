const { onCall } = require('firebase-functions/v2/https');
const { REGION } = require('../utils/config');
const { requireAdmin, str } = require('../utils/guards');
const { changePharmacyStatus } = require('./pharmacyStatus');

/** الأدمن يوافق على طلب انضمام صيدلية. */
exports.approvePharmacy = onCall({ region: REGION }, async (request) => {
  const admin = requireAdmin(request);
  const pharmacyId = str(request.data?.pharmacyId, 'pharmacyId', 5, 40);
  return changePharmacyStatus({ action: 'approve', pharmacyId, actorUid: admin.uid });
});
