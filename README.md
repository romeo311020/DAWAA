# دوائي — منصة الأدوية والصيدليات

منصة ويب متجاوبة (PWA) للبحث عن الأدوية وربط المستخدمين بالصيدليات، مع لوحة للصيدليات ولوحة إدارة.

**التقنيات:** React 18 + Vite · Firebase (Auth, Firestore, Storage, Functions, Hosting) · Zustand · TanStack Query

## حالة المشروع

| المرحلة | الوصف | الحالة |
|---|---|---|
| 1 | إعداد المشروع، Design System، RTL، الثيمات، الراوتر والحراس | مكتمل |
| 2 | Auth + Custom Claims + سكربت Admin | مكتمل (كود جاهز، يُجرَّب بعد ربط Firebase) |
| 3 | Security Rules + Cloud Functions | مكتمل كود جاهز (النشر والاختبار على Emulator بعهدة مسؤول قاعدة البيانات) |
| 4 | واجهة العميل | مكتمل ببيانات تجريبية (الربط بـ Firestore لاحقًا) |
| 5 | لوحة الصيدلية | الرئيسية والمخزون والطلبات (تجريبي) |
| 6 | لوحة Super Admin | الرئيسية (تجريبي) |
| 7 | الطلبات والإشعارات والبحث بالصورة | قادم |
| 8 | الاختبارات (Emulator) | قادم |
| 9 | النشر | قادم |

## التشغيل محليًا

```bash
cd web
npm install
cp ../.env.example .env.local   # ثم املأ إعدادات Firebase
npm run dev
```

## الأمان

- لا تُرفع أي مفاتيح أو ملفات `.env` أو Service Account (محمية في `.gitignore`).
- الدور (`customer | pharmacy | admin`) يُخزَّن في Custom Claims ويُضبط من الخادم فقط.
- حساب Admin يُنشأ عبر سكربت محلي فقط (المرحلة 2)، ولا توجد واجهة لإنشائه.
- قواعد Firestore/Storage الحالية تمنع كل شيء مؤقتًا إلى حين المرحلة 3.

## النشر على GitHub Pages

1. Settings ← Pages ← **Source: GitHub Actions**.
2. أي push على `main` يبني ويحدّث الموقع تلقائيًا (`.github/workflows/deploy-pages.yml`).
3. إعدادات Firebase تُضاف في Settings ← Secrets and variables ← Actions ← **Variables** بأسماء `VITE_FIREBASE_*` (انظر `.env.example`).
4. أضف نطاق الموقع (`USERNAME.github.io`) في Firebase Authentication ← Authorized domains.

## قاعدة البيانات (Firebase)

يتولاها مسؤول مستقل. ابدأ من [`docs/FIREBASE_SETUP.md`](docs/FIREBASE_SETUP.md) والهيكل في [`docs/DATABASE.md`](docs/DATABASE.md).

## تعيين المدير

1. سجّل حسابك من التطبيق وأكّد بريدك.
2. أنشئ `scripts/admins.local.json` (انظر `admins.example.json`).
3. نزّل Service Account خارج المستودع ثم:
```bash
cd scripts && npm install
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
node setAdmin.js
```
4. سجّل الخروج والدخول ليظهر دور المدير.

## الهوية

- الألوان: أخضر ملعب + شريط داكن + لمسة برتقالية (طابع رياضي على طريقة يلا رياضة)، ثيم فاتح وغامق — من `tokens.css`
- الأيقونات: مكتبة SVG داخلية في `shared/icons/Icon.jsx`، ولا يُستخدم أي إيموجي في المشروع
- الفوتر الموحّد: تطوير: روماني جرجس || جرجس مجيد · Development: Romany Garges || Garges Maged · تطوير منصة NOVARA
- الخط: Abd Elrady Pro
- بنية الملفات: كل قسم ومكوّن في ملفه (انظر `AGENTS.md`)

## الهيكل

```
firebase.json · firestore.rules · storage.rules
functions/   Cloud Functions (المرحلة 3)
scripts/     سكربتات إدارية محلية
web/src/
  app/ core/ shared/ layouts/ features/
```

> المعلومات الدوائية للتعريف فقط، ولا يقدّم التطبيق تشخيصًا أو جرعات أو توصيات علاجية.

## تدفق الصيدليات والقرب (v5)
- صاحب الصيدلية يسجّل حسابًا ثم يقدّم طلبًا من `/join-pharmacy` (بيانات + رخصة + موقع) ← دالة `submitPharmacyRequest`.
- الإدارة تفحص الطلب من `/admin/pharmacies` (عرض الرخصة والموقع) وتعتمد أو ترفض بسبب أو توقف ← دوال `approvePharmacy` و`rejectPharmacy` و`setPharmacyStatus`.
- بعد الاعتماد تضغط الصيدلية «تحديث الصلاحيات» ثم تدير مخزونها وأسعارها من `/pharmacy/inventory`.
- العميل يفتح `/nearby`: يحدد موقعه (لا يُرسل للخادم)، فيرى الصيدليات مرتبة بالأقرب، ويختار دواءً ليعرف هل هو متوفر وبأي سعر في كل صيدلية.
- البيانات من Firestore عبر `web/src/core/data`، وتعود لبيانات تجريبية إذا لم يُضبط Firebase. قراءة الكتالوج تتطلب تسجيل الدخول حسب القواعد.

## الهوية البصرية (v6)
- أخضر زمردي + فولت ليموني للإبراز + برتقالي للأزرار الرئيسية + أسطح داكنة؛ كل الألوان في `web/src/shared/styles/tokens.css`.
- الزوم ممنوع: viewport meta + `touch-action` في base.css + `core/utils/lockZoom.js` + حقول بحجم 16px.
- حركة: ظهور متتابع (`.stagger`) وعدّاد أرقام (`CountUp`) ويحترمان تقليل الحركة.
