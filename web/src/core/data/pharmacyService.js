import { collection, doc, getDocs, limit, orderBy, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { httpsCallable } from 'firebase/functions';
import { db, functions, storage } from '../firebase';

/** كل ما يخص الصيدليات: تقديم الطلب، مراجعة الإدارة، ومخزون الصيدلية. القواعد في firestore.rules. */

const call = (name, data) => httpsCallable(functions, name)(data).then((r) => r.data);

// ---------- طلب الانضمام (صاحب الصيدلية) ----------
export async function submitPharmacyRequest({ uid, form, file, coords }) {
  const safe = file.name.replace(/[^\w.-]+/g, '_').slice(-60);
  const licenseImagePath = `pharmacy_licenses/${uid}/${Date.now()}_${safe}`;
  await uploadBytes(ref(storage, licenseImagePath), file, { contentType: file.type });
  return call('submitPharmacyRequest', {
    name: form.name.trim(), phone: form.phone.trim(), licenseNumber: form.licenseNumber.trim(),
    governorate: form.governorate, city: form.city.trim(), street: form.street.trim(), mapUrl: form.mapUrl.trim(),
    licenseImagePath, ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
  });
}

/** حالة طلب المستخدم الحالي (من pharmacy_private التي يملكها). */
export async function fetchMyRequest(uid) {
  const snap = await getDocs(query(collection(db, 'pharmacy_private'), where('ownerUid', '==', uid), limit(1)));
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() };
}

// ---------- مراجعة الإدارة ----------
export async function fetchPharmaciesByStatus(status) {
  const [phSnap, prSnap] = await Promise.all([
    getDocs(query(collection(db, 'pharmacies'), where('status', '==', status), limit(200))),
    getDocs(query(collection(db, 'pharmacy_private'), where('status', '==', status), limit(200))),
  ]);
  const priv = new Map(prSnap.docs.map((d) => [d.id, d.data()]));
  return phSnap.docs.map((d) => ({ id: d.id, ...d.data(), private: priv.get(d.id) || {} }));
}

export const licenseUrl = (path) => getDownloadURL(ref(storage, path));
export const approvePharmacy = (pharmacyId) => call('approvePharmacy', { pharmacyId });
export const rejectPharmacy = (pharmacyId, reason) => call('rejectPharmacy', { pharmacyId, reason });
export const setPharmacyStatus = (pharmacyId, action) => call('setPharmacyStatus', { pharmacyId, action });

// ---------- مخزون الصيدلية ----------
export async function fetchOwnInventory(pharmacyId) {
  const snap = await getDocs(query(collection(db, 'pharmacy_inventory'), where('pharmacyId', '==', pharmacyId), orderBy('updatedAt', 'desc'), limit(500)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchOwnOrders(pharmacyId) {
  const snap = await getDocs(query(collection(db, 'orders'), where('pharmacyId', '==', pharmacyId), orderBy('createdAt', 'desc'), limit(100)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export const availabilityFor = (qty) => (qty <= 0 ? 'out_of_stock' : qty < 10 ? 'low' : 'in_stock');

/** إضافة صنف جديد (المعرّف pharmacyId_medicineId كما تشترط القواعد). */
export function addInventoryItem({ pharmacyId, medicineId, price, quantity }) {
  return setDoc(doc(db, 'pharmacy_inventory', `${pharmacyId}_${medicineId}`), {
    pharmacyId, medicineId, price, quantity, availability: availabilityFor(quantity), pharmacyActive: true, updatedAt: serverTimestamp(),
  });
}

export function updateInventoryItem(id, { price, quantity }) {
  return updateDoc(doc(db, 'pharmacy_inventory', id), { price, quantity, availability: availabilityFor(quantity), updatedAt: serverTimestamp() });
}
