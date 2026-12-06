// تهيئة Firebase Admin SDK مرة واحدة. على الخادم تُستخدم بيانات الاعتماد تلقائيًا.
const { initializeApp, getApps } = require('firebase-admin/app');

if (getApps().length === 0) initializeApp();

module.exports = {
  auth: () => require('firebase-admin/auth').getAuth(),
  db: () => require('firebase-admin/firestore').getFirestore(),
  FieldValue: require('firebase-admin/firestore').FieldValue,
};
