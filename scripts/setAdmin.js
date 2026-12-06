#!/usr/bin/env node
/**
 * تعيين مدير المنصة (Super Admin). هذه هي الطريقة الوحيدة لإنشاء Admin، ولا توجد واجهة لذلك.
 *
 * التشغيل (من مجلد scripts):
 *   1) نزّل Service Account من Firebase Console (Project settings > Service accounts)
 *      واحفظه خارج المستودع، ثم:
 *   2) export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
 *   3) npm install
 *   4) node setAdmin.js            # يقرأ البريدين من admins.local.json
 *      node setAdmin.js a@x.com    # أو بريد محدد
 *
 * شرط: المستخدم سجّل حسابه من التطبيق أولًا (يوجد في Authentication) وأكّد بريده.
 */
const fs = require('fs');
const path = require('path');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();

function readEmails() {
  const args = process.argv.slice(2);
  if (args.length) return args;
  const file = path.join(__dirname, 'admins.local.json');
  if (!fs.existsSync(file)) {
    console.error('لا يوجد admins.local.json. أنشئه (انظر admins.example.json) أو مرّر البريد كوسيط.');
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(file, 'utf8')).admins || [];
}

async function main() {
  const auth = getAuth();
  const db = getFirestore();

  for (const email of readEmails()) {
    let user;
    try {
      user = await auth.getUserByEmail(email);
    } catch {
      console.log(`[خطأ] ${email}: غير مسجّل. سجّل الحساب من التطبيق أولًا ثم أعد التشغيل.`);
      continue;
    }

    if (!user.emailVerified) {
      console.log(`[خطأ] ${email}: البريد غير مؤكَّد. أكّد البريد أولًا لمنع انتحال الحساب.`);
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
    console.log(`[تم] ${email}: أصبح Admin (يلزمه تسجيل الخروج والدخول مرة أخرى).`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
