const { onCall } = require('firebase-functions/v2/https');
const { REGION } = require('../utils/config');
const { requireAdmin, str, HttpsError } = require('../utils/guards');
const { changePharmacyStatus } = require('./pharmacyStatus');

/** الأدمن يوقف صيدلية معتمدة (suspend) أو يعيد تفعيلها (reactivate). */
exports.setPharmacyStatus = onCall({ region: REGION }, async (request) => {
  const admin = requireAdmin(request);
  const pharmacyId = str(request.data?.pharmacyId, 'pharmacyId', 5, 40);
  const action = request.data?.action;
  if (!['suspend', 'reactivate'].includes(action)) throw new HttpsError('invalid-argument', 'إجراء غير صالح.');
  return changePharmacyStatus({ action, pharmacyId, actorUid: admin.uid });
});
