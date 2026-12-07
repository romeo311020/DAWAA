// نصوص الواجهة العربية في مكان واحد لتسهيل الصيانة وإضافة لغات لاحقًا.
export const ar = {
  appName: 'دوائي',
  tagline: 'ابحث عن دوائك، وقارن الأسعار، واعرف أقرب صيدلية.',
  medicalDisclaimer: 'المعلومات المعروضة للتعريف فقط ولا تغني عن استشارة الطبيب أو الصيدلي.',

  // حقوق التصميم والإدارة: تظهر أسفل كل الصفحات
  credits: {
    dev_ar: 'تطوير: روماني جرجس || جرجس مجيد',
    dev_en: 'Development: Romany Garges || Garges Maged',
    platform: 'تطوير منصة NOVARA',
    profileUrl: 'https://romeo311020.github.io/Romany-Profile/',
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
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    name: 'الاسم',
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

  demoNotice: 'تعرض الصفحة بيانات تجريبية إلى حين ربط قاعدة البيانات.',
  soon: (phase) => `هذه الصفحة تُبنى في ${phase}.`,
};
