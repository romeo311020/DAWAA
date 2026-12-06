# دليل إعداد Firebase (للشخص المسؤول عن قاعدة البيانات)

كل الكود جاهز في المستودع: القواعد والفهارس والدوال. المطلوب منك إنشاء المشروع ونشر هذه الملفات.
المرجع الكامل لهيكل البيانات: [`DATABASE.md`](./DATABASE.md).

## 1) إنشاء المشروع
1. أنشئ مشروعًا في [Firebase Console](https://console.firebase.google.com).
2. **Authentication** ← Sign-in method ← فعّل **Email/Password**.
3. **Firestore Database** ← Create database ← وضع **Production**. اختر المنطقة بعناية لأنها لا تتغير لاحقًا (نقترح `eur3` أو `europe-west1`).
4. **Storage** ← Get started (نفس المنطقة).
5. **ترقية الخطة إلى Blaze**: ضرورية لنشر Cloud Functions، وقد تلزم أيضًا لـ Storage في المشاريع الجديدة. فعّل **Budget alert** (تنبيه ميزانية) من Google Cloud Billing.
6. أضف **Web app** (Project settings ← Your apps) وانسخ إعداداتها للمطوّر الذي يعمل على الواجهة، ليضعها في `web/.env.local` (القيم المطلوبة في `.env.example`).
   هذه القيم ليست أسرارًا، لكن لا تُرفع إلى GitHub.

## 2) ربط المستودع
```bash
npm install -g firebase-tools
firebase login
cp .firebaserc.example .firebaserc      # ضع Project ID الحقيقي داخله
cd functions && npm install && cd ..
```

## 3) النشر
```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
firebase deploy --only functions
```
- بناء الفهارس يستغرق بضع دقائق. تابعه من Firestore ← Indexes.
- أول نشر لقواعد Storage التي تقرأ من Firestore (`prescriptions/...`) قد يطلب منحك صلاحية تلقائيًا؛ وافق عليها.
- الدوال كلها في المنطقة `europe-west1` (ملف `functions/src/utils/config.js`). لو غيّرتها فأبلغ مطوّر الواجهة.

## 4) إضافة النطاقات المسموحة
Authentication ← Settings ← Authorized domains: أضف نطاق الموقع المنشور (Hosting أو أي نطاق آخر).

## 5) تعيين مدير المنصة (مرة واحدة)
الأدمن لا يُنشأ من أي واجهة. الخطوات:
1. صاحب الحساب يسجّل من التطبيق ويؤكد بريده (Authentication ← Users يظهر "verified").
2. نزّل Service Account من Project settings ← Service accounts، واحفظه **خارج المستودع**.
3. أنشئ `scripts/admins.local.json` (انظر `admins.example.json`) بالبريدين المعتمدين.
4. ثم:
```bash
cd scripts && npm install
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
node setAdmin.js
```
5. المدير يسجّل خروجًا ودخولًا ليظهر دوره. احذف ملف الـ Service Account من الجهاز بعد الانتهاء.

## 5.1) أمان إضافي (مستحسن)
- فعّل **App Check** (reCAPTCHA v3) للتطبيق، ثم فعّل الإنفاذ على Firestore وStorage بعد التأكد أن التطبيق يعمل.
- راجع **Usage** و**Budget alerts** أسبوعيًا في البداية.

## 6) الاختبار قبل الإطلاق (Emulator)
```bash
firebase emulators:start      # يتطلب Java
cd tests && npm install && npm test
```
الاختبارات تتحقق من أهم قواعد الأمان (مثلًا: العميل لا يستطيع رفع دوره، ولا يقرأ الأدمن غير أدمن بيانات الترخيص).
**لم تُشغَّل هذه الاختبارات بعد في بيئة الكتابة** (لا يتوفر Emulator هناك)، فشغّلها قبل النشر وأبلغنا بأي فشل.

## 7) ما لا يُدخَل يدويًا
- لا تُنشئ مستندات `users` أو `pharmacies` أو `orders` يدويًا من الـ Console، فهي تُنشأ من الدوال وقواعد الأمان تمنع الواجهة من ذلك.
- الأدوية والتصنيفات تُدخلها الإدارة من لوحة الأدمن (المرحلة 6)، ولا يوجد أي بيانات وهمية.
