// نصوص الواجهة العربية في مكان واحد لتسهيل الصيانة وإضافة لغات لاحقًا.
export const ar = {
  appName: 'دوائي',
  medicalDisclaimer: 'المعلومات المعروضة للتعريف فقط ولا تغني عن استشارة الطبيب أو الصيدلي.',

  nav: {
    medicines: 'الأدوية',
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

  soon: (phase) => `هذه الصفحة تُبنى في ${phase}.`,
};
