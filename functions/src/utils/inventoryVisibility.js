// إخفاء/إظهار مخزون صيدلية (pharmacyActive) عند إيقافها أو إعادة تفعيلها.
// يعمل على دفعات حتى لا تتجاوز العملية حدود Firestore، ويتوقف تلقائيًا عند عدم وجود وثائق مخالفة.
const { db } = require('./admin');

async function setInventoryVisibility(pharmacyId, visible) {
  for (;;) {
    const snap = await db().collection('pharmacy_inventory')
      .where('pharmacyId', '==', pharmacyId)
      .where('pharmacyActive', '==', !visible)
      .limit(400)
      .get();
    if (snap.empty) return;
    const batch = db().batch();
    snap.docs.forEach((d) => batch.update(d.ref, { pharmacyActive: visible }));
    await batch.commit();
  }
}

module.exports = { setInventoryVisibility };
