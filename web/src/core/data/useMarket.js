import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../firebase';
import { useAuthStore } from '../auth/authStore';
import { fetchCategories, fetchInventory, fetchMedicines, fetchPharmacies } from './marketService';

const STOCK = { in_stock: 'available', low: 'low', out_of_stock: 'out' };

/**
 * هوك واحد يجمع بيانات السوق مع مساعدات جاهزة:
 * offersFor(medicineId) ← عروض مرتبة بالسعر، summary(medicineId) ← أقل سعر وعدد الصيدليات المتوفرة.
 */
export function useMarket() {
  // قواعد Firestore تشترط تسجيل الدخول لقراءة الكتالوج والصيدليات
  const { user, loading: authLoading } = useAuthStore();
  const enabled = isFirebaseConfigured && Boolean(user);
  const cats = useQuery({ queryKey: ['categories'], queryFn: fetchCategories, enabled });
  const meds = useQuery({ queryKey: ['medicines'], queryFn: fetchMedicines, enabled });
  const phs = useQuery({ queryKey: ['pharmacies'], queryFn: fetchPharmacies, enabled });
  const inv = useQuery({ queryKey: ['inventory'], queryFn: fetchInventory, enabled });

  const categories = cats.data || [];
  const medicines = meds.data || [];
  const pharmacies = phs.data || [];

  const byMedicine = useMemo(() => {
    const phMap = new Map(pharmacies.map((p) => [p.id, p]));
    const map = new Map();
    for (const r of inv.data || []) {
      const pharmacy = phMap.get(r.pharmacyId);
      if (!pharmacy) continue; // مخزون صيدلية غير معتمدة/غير ظاهرة
      const offer = { pharmacyId: r.pharmacyId, price: r.price, stock: STOCK[r.availability] || 'out', pharmacy };
      if (!map.has(r.medicineId)) map.set(r.medicineId, []);
      map.get(r.medicineId).push(offer);
    }
    for (const list of map.values()) list.sort((a, b) => a.price - b.price);
    return map;
  }, [inv.data, pharmacies]);

  const offersFor = (id) => byMedicine.get(id) || [];
  const summary = (id) => {
    const avail = offersFor(id).filter((o) => o.stock !== 'out');
    return { count: avail.length, min: avail.length ? avail[0].price : null };
  };

  return {
    categories, medicines, pharmacies, offersFor, summary,
    medicineById: (id) => medicines.find((m) => m.id === id),
    categoryOf: (id) => categories.find((c) => c.id === id),
    needsLogin: isFirebaseConfigured && !authLoading && !user,
    needsConfiguration: !isFirebaseConfigured,
    loading: authLoading || (enabled && (cats.isLoading || meds.isLoading || phs.isLoading || inv.isLoading)),
    error: cats.error || meds.error || phs.error || inv.error,
  };
}
