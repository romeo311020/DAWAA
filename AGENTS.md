# دليل العمل على المشروع (للمطورين وأدوات الذكاء الاصطناعي)

## القاعدة الأساسية: كل قسم في ملفه
- **مكوّن واحد = ملف JSX واحد + ملف CSS بجانبه** بنفس الاسم (`Button.jsx` + `Button.css`).
- **كل قسم (feature) له مجلد خاص** داخل `web/src/features/` ويعرّف مساراته في ملف `*.routes.jsx` خاص به.
- كل صفحة في ملف مستقل، وكل ملف في أعلاه أو على دالته تعليق عربي قصير يوضح وظيفته.
- لا ملفات ضخمة تجمع عدة أقسام. إن تجاوز الملف نحو 200 سطر فقسّمه.
- النصوص العربية في `web/src/core/i18n/ar.js` وليس داخل المكونات إن كانت مشتركة.

## الهوية البصرية
- الألوان: **أخضر ملعب + شريط داكن + برتقالي** (طابع رياضي)، بثيم فاتح وغامق.
- **ممنوع الإيموجي نهائيًا**؛ الأيقونات من `shared/icons/Icon.jsx` فقط (SVG).
- الفوتر الثابت: «تطوير: روماني جرجس || جرجس مجيد» وما يقابله بالإنجليزية وسطر «تطوير منصة NOVARA» في `SiteFooter`.
- كل الألوان من `web/src/shared/styles/tokens.css` فقط عبر `var(--...)`. ممنوع كتابة ألوان ثابتة داخل المكونات.
- الخط: **Abd Elrady Pro** (ملفات `web/public/fonts/`). وزنان فقط: 400 و700.
- RTL كامل: استخدم الخصائص المنطقية (`margin-inline-start`, `inset-inline-end`...) بدل left/right.

## الأمان
- لا مفاتيح ولا `.env` ولا Service Account في المستودع.
- الدور يأتي من Custom Claims ويُضبط من الخادم فقط. حارس الواجهة للتجربة فقط، والفرض الحقيقي في Security Rules و Cloud Functions.
- ممنوع تقديم جرعات أو تشخيص أو توصيات علاجية في أي نص.

## قاعدة البيانات
- مسؤولها شخص مستقل. المرجع: `docs/DATABASE.md` و`docs/FIREBASE_SETUP.md`. أي تعديل في الحقول أو القواعد يُحدَّث في هذين الملفين وفي `tests/`.
- الدوال: ملف لكل دالة في `functions/src/<قسم>/` وتُجمَّع في `functions/src/index.js`.

## خريطة المجلدات
```
web/src/
  app/        App.jsx (المزوّدات) · router.jsx (يجمع مسارات الأقسام)
  core/       firebase.js · auth/ · guards/ · theme/ · i18n/
  shared/     components/ (مكونات عامة) · styles/ (tokens, base, fonts)
  layouts/    CustomerLayout · PanelLayout
  features/
    customer/        مسارات العميل
    system/          صفحات النظام (غير مصرّح، غير موجود، Firebase غير مضبوط)
    admin-panel/     لوحة الإدارة
    pharmacy-panel/  لوحة الصيدلية
```

## الهوية البصرية (v6)
- أخضر زمردي + فولت ليموني للإبراز + برتقالي للأزرار الرئيسية + أسطح داكنة؛ كل الألوان في `web/src/shared/styles/tokens.css`.
- الزوم ممنوع: viewport meta + `touch-action` في base.css + `core/utils/lockZoom.js` + حقول بحجم 16px.
- حركة: ظهور متتابع (`.stagger`) وعدّاد أرقام (`CountUp`) ويحترمان تقليل الحركة.
