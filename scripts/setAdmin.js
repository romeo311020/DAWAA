#!/usr/bin/env node
/**
 * تعيين مدير المنصة (Super Admin). هذه هي الطريقة الوحيدة لإنشاء Admin، ولا توجد واجهة لذلك.
 *
 * التشغيل (من مجلد scripts):
 *   1) نزّل Service Account من Firebase Console (Project settings > Service accounts)
 *      واحفظه خارج المستودع، ثم:
 *   2) export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
 *   3) npm install
 *   4) node setAdmin.js            # يقرأ uids/emails من admins.local.json
 *      node setAdmin.js uid:AUTH_UID
 *      node setAdmin.js admin@example.com
 *
 * شرط: المستخدم سجّل حسابه من التطبيق أولًا. حساب الهاتف يُحدّد بـ UID، والبريد يجب أن يكون موثّقًا.
 */
const fs = require('fs');
const path = require('path');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();

function readTargets() {
  const args = process.argv.slice(2);
  if (args.length) return args.map((value) => (
    value.startsWith('uid:') ? { uid: value.slice(4) } : { email: value.replace(/^email:/, '') }
  ));
  const file = path.join(__dirname, 'admins.local.json');
  if (!fs.existsSync(file)) {
    console.error('لا يوجد admins.local.json. أنشئه (انظر admins.example.json) أو مرّر UID/بريد كوسيط.');
    process.exit(1);
  }
  const config = JSON.parse(fs.readFileSync(file, 'utf8'));
  return [
    ...(config.uids || []).map((uid) => ({ uid })),
    ...(config.emails || config.admins || []).map((email) => ({ email })),
  ];
}

async function main() {
  const auth = getAuth();
  const db = getFirestore();

  for (const target of readTargets()) {
    const label = target.uid || target.email;
    let user;
    try {
      user = target.uid ? await auth.getUser(target.uid) : await auth.getUserByEmail(target.email);
    } catch {
      console.log(`[خطأ] ${label}: غير مسجّل. سجّل الحساب من التطبيق أولًا ثم أعد التشغيل.`);
      continue;
    }

    if (!user.emailVerified && !user.phoneNumber) {
      console.log(`[خطأ] ${label}: لا يوجد بريد موثّق أو رقم هاتف موثّق.`);
      continue;
    }

    const previous = user.customClaims?.role || null;
    await auth.setCustomUserClaims(user.uid, { ...(user.customClaims || {}), role: 'admin' });
    await db.collection('users').doc(user.uid).set({ role: 'admin' }, { merge: true });
    await db.collection('audit_logs').add({
      actorUid: 'script:setAdmin',
      action: 'admin.grant',
      targetType: 'user',
      targetId: user.uid,
      before: { role: previous },
      after: { role: 'admin' },
      createdAt: FieldValue.serverTimestamp(),
    });
    console.log(`[تم] ${user.uid}: أصبح Admin (يلزمه تسجيل الخروج والدخول مرة أخرى).`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
