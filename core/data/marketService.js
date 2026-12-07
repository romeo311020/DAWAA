import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';
import { categories as demoCats, demoInventory, medicines as demoMeds, pharmacies as demoPharmacies } from '../demo/demoData';

/**
 * طبقة قراءة بيانات السوق (الأدوية/الصيدليات/المخزون) من Firestore.
 * عند عدم ضبط Firebase تُرجع بيانات تجريبية بنفس الشكل. كل استعلام يطابق شروط Security Rules
 * (isActive / status=='approved' / pharmacyActive==true) وإلا يُرفض.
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

export async function fetchCategories() {
  if (!isFirebaseConfigured) return demoCats;
  const snap = await getDocs(query(collection(db, 'categories'), where('isActive', '==', true), limit(100)));
  return rows(snap).map(mapCategory).sort((a, b) => a.order - b.order);
}

export async function fetchMedicines() {
  if (!isFirebaseConfigured) return demoMeds;
  const snap = await getDocs(query(collection(db, 'medicines'), where('isActive', '==', true), orderBy('nameLower'), limit(500)));
  return rows(snap).map(mapMedicine);
}

export async function fetchPharmacies() {
  if (!isFirebaseConfigured) return demoPharmacies;
  const snap = await getDocs(query(collection(db, 'pharmacies'), where('status', '==', 'approved'), limit(300)));
  return rows(snap).map(mapPharmacy);
}

/** كل صفوف المخزون الفعّالة (صيدليات معتمدة فقط). تُجمَّع في الواجهة حسب الدواء. */
export async function fetchInventory() {
  if (!isFirebaseConfigured) return demoInventory;
  const snap = await getDocs(query(collection(db, 'pharmacy_inventory'), where('pharmacyActive', '==', true), limit(1500)));
  return rows(snap).map((r) => ({
    pharmacyId: r.pharmacyId, medicineId: r.medicineId, price: r.price, availability: r.availability, quantity: r.quantity,
  }));
}
