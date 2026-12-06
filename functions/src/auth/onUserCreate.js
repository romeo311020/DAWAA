// يعمل تلقائيًا عند إنشاء أي مستخدم جديد:
//  1) يضبط الدور customer في Custom Claims (لا يستطيع العميل تغييره)
//  2) ينشئ وثيقة users/{uid}
// لا يمنح هذا الكود أي دور أعلى من customer مهما كان البريد المستخدم.
const functions = require('firebase-functions/v1');
const { auth, db, FieldValue } = require('../utils/admin');

exports.onUserCreate = functions.region('europe-west1').auth.user().onCreate(async (user) => {
  await auth().setCustomUserClaims(user.uid, { role: 'customer' });

  await db().collection('users').doc(user.uid).set({
    displayName: user.displayName || null,
    email: user.email || null,
    phone: user.phoneNumber || null,
    role: 'customer',
    status: 'active',
    addresses: [],
    themePref: null,
    createdAt: FieldValue.serverTimestamp(),
  });
});
