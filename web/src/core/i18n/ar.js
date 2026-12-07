// نصوص الواجهة العربية في مكان واحد لتسهيل الصيانة وإضافة لغات لاحقًا.
export const ar = {
  appName: 'دوائي',
  tagline: 'ابحث عن دوائك، وقارن الأسعار، واعرف أقرب صيدلية.',

  // حقوق التصميم والإدارة: تظهر أسفل كل الصفحات
  credits: {
    dev_ar: 'تطوير: روماني جرجس || جرجس مجيد',
    dev_en: 'Development: Romany Garges || Garges Maged',
    platform: 'تطوير منصة NOVARA',
    profileUrl: 'https://romeo311020.github.io/Romany-Profile/',
    sectionTitleAr: 'تم التطوير بواسطة',
    sectionTitleEn: 'Developed By',
    contactTitle: 'تواصل معنا',
    pageLink: 'المطورون والتواصل',
    pageHint: 'تعرف على فريق التطوير وطرق التواصل',
    backToAccount: 'رجوع إلى حسابي',
    romanyName: 'المهندس روماني جرجس',
    gargesName: 'جرجس مجيد',
    portfolio: 'Portfolio',
    whatsapp: 'تواصل عبر واتساب',
    gargesUsername: '@Garges.1g1',
    copyNumber: 'نسخ الرقم',
    copied: 'تم نسخ الرقم',
    copyright: '© 2026 All Rights Reserved.',
    care: 'Developed with care by Romany Garges & Garges Maged.',
    phones: [
      { display: '01027675035', whatsapp: '201027675035' },
      { display: '01286716976', whatsapp: '201286716976' },
    ],
  },


  nav: {
    medicines: 'الأدوية',
    nearby: 'القريبة',
    cart: 'السلة',
    categories: 'الأنواع والوصف',
    account: 'حسابي',
  },

  theme: { toLight: 'الوضع الفاتح', toDark: 'الوضع الداكن' },

  auth: {
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    name: 'الاسم',
    phone: 'رقم الهاتف',
    phoneHint: 'أدخل رقم هاتف مصري مثل 01012345678',
    verificationCode: 'رمز التحقق',
    sendCode: 'إرسال رمز التحقق',
    verifyCode: 'تأكيد الرمز',
    resendCode: 'إعادة إرسال الرمز',
    changePhone: 'تغيير الرقم',
  },

  guard: {
    loading: 'جارٍ التحميل…',
    forbiddenTitle: 'غير مصرّح لك بالدخول',
    forbiddenBody: 'ليست لديك صلاحية للوصول إلى هذه الصفحة.',
    back: 'العودة للرئيسية',
    notConfiguredTitle: 'لم يتم ربط Firebase بعد',
    notConfiguredBody:
      'أنشئ ملف web/.env.local من .env.example وضع فيه إعدادات مشروع Firebase ثم أعد تشغيل الخادم.',
  },

  pharmacy: { panel: 'لوحة الصيدلية' },
  admin: { panel: 'لوحة الإدارة' },

  soon: (phase) => `هذه الصفحة تُبنى في ${phase}.`,
};
