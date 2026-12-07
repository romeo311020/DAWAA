import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * طبقة قراءة بيانات السوق (الأدوية/الصيدليات/المخزون) من Firestore.
 * كل استعلام يطابق شروط Security Rules (isActive / status=='approved' / pharmacyActive==true).
 */

const ICONS = { pain: 'zap', cold: 'lungs', stomach: 'drop', vitamins: 'leaf', skin: 'bandage', kids: 'baby', eyes: 'eye', dental: 'tooth' };

const mapCategory = (d) => ({
  id: d.id, name: d.name, blurb: d.description || '', icon: ICONS[d.slug] || 'pill', order: d.order ?? 0,
});

const mapMedicine = (d) => ({
  id: d.id, name: d.name, generic: d.activeIngredient || '', category: d.categoryId, form: d.dosageForm || '',
  rx: Boolean(d.requiresPrescription), about: d.description || '',
});

const mapPharmacy = (d) => ({
  id: d.id, name: d.name, phone: d.phone || '', area: d.address?.city || '', governorate: d.address?.governorate || '',
  address: d.address?.street || '', geo: d.address?.geo || null, hours: d.workingHours || '', open: true,
});

const rows = (snap) => snap.docs.map((x) => ({ id: x.id, ...x.data() }));

function requireDatabase() {
  if (!db) throw Object.assign(new Error('Firebase is not configured'), { code: 'app/not-configured' });
  return db;
}

export async function fetchCategories() {
  const database = requireDatabase();
  const snap = await getDocs(query(collection(database, 'categories'), where('isActive', '==', true), limit(100)));
  return rows(snap).map(mapCategory).sort((a, b) => a.order - b.order);
}

export async function fetchMedicines() {
  const database = requireDatabase();
  const snap = await getDocs(query(collection(database, 'medicines'), where('isActive', '==', true), orderBy('nameLower'), limit(500)));
  return rows(snap).map(mapMedicine);
}

export async function fetchPharmacies() {
  const database = requireDatabase();
  const snap = await getDocs(query(collection(database, 'pharmacies'), where('status', '==', 'approved'), limit(300)));
  return rows(snap).map(mapPharmacy);
}

/** كل صفوف المخزون الفعّالة (صيدليات معتمدة فقط). تُجمَّع في الواجهة حسب الدواء. */
export async function fetchInventory() {
  const database = requireDatabase();
  const snap = await getDocs(query(collection(database, 'pharmacy_inventory'), where('pharmacyActive', '==', true), limit(1500)));
  return rows(snap).map((r) => ({
    pharmacyId: r.pharmacyId, medicineId: r.medicineId, price: r.price, availability: r.availability, quantity: r.quantity,
  }));
}
