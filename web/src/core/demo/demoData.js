// بيانات تجريبية لعرض الواجهات قبل ربط Firebase. تُستبدل بقراءات Firestore لاحقًا بنفس الشكل.
// لا جرعات ولا توصيات علاجية هنا: المعلومات للتعريف فقط.

export const categories = [
  { id: 'pain', name: 'مسكنات وخافضات حرارة', icon: 'zap', blurb: 'أدوية الألم والحرارة' },
  { id: 'cold', name: 'البرد والجهاز التنفسي', icon: 'lungs', blurb: 'الكحة والاحتقان والحساسية' },
  { id: 'stomach', name: 'الجهاز الهضمي', icon: 'drop', blurb: 'المعدة والقولون والحموضة' },
  { id: 'vitamins', name: 'فيتامينات ومكملات', icon: 'leaf', blurb: 'مكملات غذائية يومية' },
  { id: 'skin', name: 'الجلدية والعناية', icon: 'bandage', blurb: 'كريمات ومراهم ولوشن' },
  { id: 'kids', name: 'الأطفال والرضع', icon: 'baby', blurb: 'منتجات مخصصة للأطفال' },
  { id: 'eyes', name: 'العيون والأذن', icon: 'eye', blurb: 'قطرات ومحاليل' },
  { id: 'dental', name: 'الفم والأسنان', icon: 'tooth', blurb: 'معاجين وغسول ومطهرات' },
];

export const pharmacies = [
  { id: 'ph1', geo: { lat: 30.0626, lng: 31.3219 }, name: 'صيدلية النور', area: 'مدينة نصر', address: '12 شارع عباس العقاد', phone: '0100 000 0001', hours: '9 ص - 12 م', open: true },
  { id: 'ph2', geo: { lat: 29.9602, lng: 31.2569 }, name: 'صيدلية الشفاء', area: 'المعادي', address: '7 شارع 9', phone: '0100 000 0002', hours: '24 ساعة', open: true },
  { id: 'ph3', geo: { lat: 30.0383, lng: 31.2087 }, name: 'صيدلية الأمل', area: 'الدقي', address: '30 شارع التحرير', phone: '0100 000 0003', hours: '10 ص - 11 م', open: true },
  { id: 'ph4', geo: { lat: 30.0911, lng: 31.3225 }, name: 'صيدلية الحياة', area: 'مصر الجديدة', address: '4 شارع الحجاز', phone: '0100 000 0004', hours: '8 ص - 10 م', open: false },
  { id: 'ph5', geo: { lat: 29.9871, lng: 31.2118 }, name: 'صيدلية السلام', area: 'الهرم', address: '58 شارع فيصل', phone: '0100 000 0005', hours: '24 ساعة', open: true },
];

export const medicines = [
  { id: 'm1', name: 'بنادول', generic: 'باراسيتامول', category: 'pain', form: 'أقراص', rx: false, about: 'مسكن للألم وخافض للحرارة. اقرأ النشرة الداخلية وراجع الصيدلي قبل الاستخدام.' },
  { id: 'm2', name: 'بروفين', generic: 'إيبوبروفين', category: 'pain', form: 'أقراص', rx: false, about: 'من مضادات الالتهاب غير الستيرويدية. استشر الطبيب إذا كانت لديك حساسية أو أمراض مزمنة.' },
  { id: 'm3', name: 'كتافلام', generic: 'ديكلوفيناك', category: 'pain', form: 'أقراص', rx: false, about: 'يستخدم في آلام العضلات والمفاصل حسب إرشاد الطبيب أو الصيدلي.' },
  { id: 'm4', name: 'كونجستال', generic: 'باراسيتامول + مضاد احتقان', category: 'cold', form: 'أقراص', rx: false, about: 'تركيبة شائعة لأعراض البرد. تحقق من التعارض مع أدويتك الأخرى.' },
  { id: 'm5', name: 'فيك فاپورب', generic: 'مرهم موضعي', category: 'cold', form: 'مرهم', rx: false, about: 'للاستخدام الخارجي فقط حسب النشرة.' },
  { id: 'm6', name: 'جافيسكون', generic: 'ألجينات + مضاد حموضة', category: 'stomach', form: 'شراب', rx: false, about: 'يُستخدم لأعراض الحموضة والارتجاع. راجع الصيدلي عند استمرار الأعراض.' },
  { id: 'm7', name: 'بيوفلور', generic: 'مكمل بروبيوتيك', category: 'stomach', form: 'أكياس', rx: false, about: 'مكمل غذائي. لا يغني عن استشارة الطبيب.' },
  { id: 'm8', name: 'سنتروم', generic: 'فيتامينات ومعادن متعددة', category: 'vitamins', form: 'أقراص', rx: false, about: 'مكمل غذائي يومي. اتبع التعليمات المكتوبة على العبوة.' },
  { id: 'm9', name: 'فيتامين د3', generic: 'كوليكالسيفيرول', category: 'vitamins', form: 'كبسولات', rx: false, about: 'مكمل غذائي. يُفضَّل تحديد الاحتياج بتحليل واستشارة الطبيب.' },
  { id: 'm10', name: 'بيبانثين', generic: 'ديكسبانثينول', category: 'skin', form: 'كريم', rx: false, about: 'كريم للعناية بالجلد. للاستخدام الخارجي.' },
  { id: 'm11', name: 'بيبي فاميلي', generic: 'منتج عناية بالرضع', category: 'kids', form: 'لوشن', rx: false, about: 'منتج عناية للأطفال. اختبر على مساحة صغيرة أولًا.' },
  { id: 'm12', name: 'أوتريفين', generic: 'قطرة أنف', category: 'cold', form: 'قطرة', rx: false, about: 'لا يُستخدم لفترات طويلة. راجع النشرة.' },
  { id: 'm13', name: 'هيالو بلس', generic: 'قطرة ترطيب للعين', category: 'eyes', form: 'قطرة', rx: false, about: 'قطرة مرطبة للعين حسب النشرة.' },
  { id: 'm14', name: 'سيجنال', generic: 'معجون أسنان', category: 'dental', form: 'معجون', rx: false, about: 'منتج عناية يومي بالفم والأسنان.' },
  { id: 'm15', name: 'أوجمنتين', generic: 'مضاد حيوي', category: 'cold', form: 'أقراص', rx: true, about: 'يُصرف بوصفة طبية فقط. لا تستخدمه دون إشراف الطبيب.' },
  { id: 'm16', name: 'كونكور', generic: 'دواء قلب وضغط', category: 'pain', form: 'أقراص', rx: true, about: 'يُصرف بوصفة طبية فقط.' },
];

// عروض الصيدليات: سعر + حالة التوفر لكل دواء
const OFFER_TABLE = {
  m1: [['ph1', 32, 'available'], ['ph2', 34, 'available'], ['ph3', 33, 'low'], ['ph5', 31, 'available']],
  m2: [['ph1', 48, 'available'], ['ph3', 50, 'available'], ['ph4', 47, 'low']],
  m3: [['ph2', 55, 'available'], ['ph5', 54, 'available']],
  m4: [['ph1', 40, 'available'], ['ph2', 42, 'available'], ['ph3', 41, 'available']],
  m5: [['ph1', 36, 'available'], ['ph5', 35, 'available']],
  m6: [['ph2', 70, 'available'], ['ph3', 72, 'low'], ['ph5', 69, 'available']],
  m7: [['ph1', 95, 'available'], ['ph4', 92, 'available']],
  m8: [['ph2', 210, 'available'], ['ph3', 215, 'available'], ['ph5', 205, 'low']],
  m9: [['ph1', 120, 'available'], ['ph2', 118, 'available'], ['ph3', 125, 'available']],
  m10: [['ph1', 88, 'available'], ['ph5', 85, 'available']],
  m11: [['ph3', 110, 'available'], ['ph4', 108, 'available']],
  m12: [['ph1', 28, 'available'], ['ph2', 30, 'available'], ['ph5', 27, 'available']],
  m13: [['ph2', 140, 'available'], ['ph3', 145, 'low']],
  m14: [['ph1', 45, 'available'], ['ph2', 46, 'available'], ['ph3', 44, 'available'], ['ph5', 43, 'available']],
  m15: [['ph2', 160, 'available'], ['ph5', 158, 'available']],
  m16: [['ph1', 130, 'available'], ['ph3', 128, 'low']],
};

export function offersFor(medicineId) {
  return (OFFER_TABLE[medicineId] || []).map(([pharmacyId, price, stock]) => ({
    pharmacyId,
    price,
    stock,
    pharmacy: pharmacies.find((p) => p.id === pharmacyId),
  }));
}

// صفوف مخزون تجريبية بنفس شكل pharmacy_inventory
export const demoInventory = Object.entries(OFFER_TABLE).flatMap(([medicineId, rows]) =>
  rows.map(([pharmacyId, price, stock]) => ({
    pharmacyId, medicineId, price, availability: stock === 'available' ? 'in_stock' : stock === 'low' ? 'low' : 'out_of_stock',
  })),
);

export const minPrice = (id) => Math.min(...offersFor(id).map((o) => o.price));
export const categoryOf = (id) => categories.find((c) => c.id === id);
export const medicineById = (id) => medicines.find((m) => m.id === id);

export const stockLabel = { available: 'متوفر', low: 'كمية محدودة', out: 'غير متوفر' };
export const stockTone = { available: 'success', low: 'warning', out: 'danger' };

// ---- لوحة الصيدلية ----
export const pharmacyStats = [
  { label: 'أصناف في المخزون', value: 148, icon: 'box' },
  { label: 'طلبات اليوم', value: 23, icon: 'file' },
  { label: 'كمية محدودة', value: 9, icon: 'alert' },
  { label: 'مشاهدات الصيدلية', value: 1260, icon: 'eye' },
];

export const pharmacyOrders = [
  { id: 'A-1042', customer: 'أحمد محمود', items: 3, total: 185, status: 'new', time: 'منذ 5 دقائق' },
  { id: 'A-1041', customer: 'سارة علي', items: 1, total: 48, status: 'preparing', time: 'منذ 20 دقيقة' },
  { id: 'A-1040', customer: 'محمد حسن', items: 5, total: 392, status: 'ready', time: 'منذ ساعة' },
  { id: 'A-1039', customer: 'منى إبراهيم', items: 2, total: 96, status: 'done', time: 'منذ 3 ساعات' },
  { id: 'A-1038', customer: 'كريم سمير', items: 4, total: 210, status: 'done', time: 'أمس' },
];

export const orderStatus = {
  new: { label: 'جديد', tone: 'accent' },
  preparing: { label: 'جارٍ التجهيز', tone: 'warning' },
  ready: { label: 'جاهز للاستلام', tone: 'success' },
  done: { label: 'مكتمل', tone: 'neutral' },
};

export const inventoryRows = medicines.slice(0, 12).map((m, i) => ({
  id: m.id,
  name: m.name,
  generic: m.generic,
  price: minPrice(m.id) + 2,
  qty: [42, 18, 6, 55, 30, 12, 4, 61, 27, 33, 9, 48][i],
}));

// ---- لوحة الإدارة ----
export const adminStats = [
  { label: 'مستخدمون', value: 3420, icon: 'users', delta: '+86 هذا الأسبوع' },
  { label: 'صيدليات معتمدة', value: 124, icon: 'pharmacy', delta: '+5 هذا الأسبوع' },
  { label: 'أدوية مسجلة', value: 2310, icon: 'pill', delta: '+40 هذا الشهر' },
  { label: 'طلبات الشهر', value: 8905, icon: 'file', delta: '+12٪ عن الشهر الماضي' },
];

export const pendingPharmacies = [
  { id: 'r1', name: 'صيدلية الفجر', owner: 'د. هاني عادل', area: 'طنطا', date: 'اليوم' },
  { id: 'r2', name: 'صيدلية المدينة', owner: 'د. نهى فؤاد', area: 'المنصورة', date: 'أمس' },
  { id: 'r3', name: 'صيدلية الرحمة', owner: 'د. أيمن سالم', area: 'أسيوط', date: 'منذ يومين' },
];

export const recentActivity = [
  { id: 'e1', text: 'تمت الموافقة على صيدلية الشفاء', time: 'منذ 10 دقائق', icon: 'check' },
  { id: 'e2', text: 'تسجيل مستخدم جديد', time: 'منذ 25 دقيقة', icon: 'user' },
  { id: 'e3', text: 'إضافة دواء جديد إلى الكتالوج', time: 'منذ ساعة', icon: 'pill' },
  { id: 'e4', text: 'رفض طلب انضمام صيدلية', time: 'منذ 3 ساعات', icon: 'alert' },
];
