// اختبارات أمان Firestore. تُشغَّل عبر: npm test (داخل مجلد tests، تتطلب Emulator وJava).
import { test, before, after } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-pharma',
    firestore: { rules: readFileSync('../firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  });
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/cust1'), { role: 'customer', status: 'active', displayName: 'عميل' });
    await setDoc(doc(db, 'pharmacies/ph1'), { name: 'صيدلية', status: 'approved' });
    await setDoc(doc(db, 'pharmacies/ph2'), { name: 'قيد المراجعة', status: 'pending' });
    await setDoc(doc(db, 'pharmacy_private/ph1'), { ownerUid: 'owner1', licenseNumber: '123' });
    await setDoc(doc(db, 'medicines/m1'), { name: 'دواء', isActive: true });
    await setDoc(doc(db, 'audit_logs/a1'), { action: 'x' });
  });
});
after(() => env.cleanup());

const asCustomer = () => env.authenticatedContext('cust1', { role: 'customer' }).firestore();
const asOwner = () => env.authenticatedContext('owner1', { role: 'pharmacy', pharmacyId: 'ph1' }).firestore();
const asAdmin = () => env.authenticatedContext('adm1', { role: 'admin' }).firestore();

test('غير المسجّل لا يقرأ الأدوية', () => assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'medicines/m1'))));
test('العميل يقرأ الدواء النشط', () => assertSucceeds(getDoc(doc(asCustomer(), 'medicines/m1'))));
test('العميل لا يكتب في الأدوية', () => assertFails(setDoc(doc(asCustomer(), 'medicines/m2'), { name: 'x', isActive: true })));
test('العميل لا يغيّر دوره', () => assertFails(updateDoc(doc(asCustomer(), 'users/cust1'), { role: 'admin' })));
test('العميل يعدّل اسمه', () => assertSucceeds(updateDoc(doc(asCustomer(), 'users/cust1'), { displayName: 'اسم جديد' })));
test('العميل لا يقرأ صيدلية قيد المراجعة', () => assertFails(getDoc(doc(asCustomer(), 'pharmacies/ph2'))));
test('العميل لا يقرأ بيانات الترخيص', () => assertFails(getDoc(doc(asCustomer(), 'pharmacy_private/ph1'))));
test('المالك يقرأ بيانات ترخيصه', () => assertSucceeds(getDoc(doc(asOwner(), 'pharmacy_private/ph1'))));
test('الصيدلية لا تغيّر حالتها', () => assertFails(updateDoc(doc(asOwner(), 'pharmacies/ph1'), { status: 'approved', name: 'صيدلية', updatedAt: serverTimestamp() })));
test('الصيدلية تضيف مخزونًا صحيحًا', () => assertSucceeds(setDoc(doc(asOwner(), 'pharmacy_inventory/ph1_m1'), {
  pharmacyId: 'ph1', medicineId: 'm1', price: 25.5, quantity: 10, availability: 'in_stock', pharmacyActive: true, updatedAt: serverTimestamp(),
})));
test('الصيدلية لا تكتب مخزون صيدلية أخرى', () => assertFails(setDoc(doc(asOwner(), 'pharmacy_inventory/ph9_m1'), {
  pharmacyId: 'ph9', medicineId: 'm1', price: 5, quantity: 1, availability: 'in_stock', pharmacyActive: true, updatedAt: serverTimestamp(),
})));
test('سعر سالب مرفوض', () => assertFails(setDoc(doc(asOwner(), 'pharmacy_inventory/ph1_m1'), {
  pharmacyId: 'ph1', medicineId: 'm1', price: -1, quantity: 1, availability: 'in_stock', pharmacyActive: true, updatedAt: serverTimestamp(),
})));
test('العميل لا ينشئ طلبًا مباشرة', () => assertFails(setDoc(doc(asCustomer(), 'orders/o1'), { customerUid: 'cust1', pharmacyId: 'ph1' })));
test('العميل لا يقرأ سجل العمليات', () => assertFails(getDoc(doc(asCustomer(), 'audit_logs/a1'))));
test('الأدمن يقرأ سجل العمليات', () => assertSucceeds(getDoc(doc(asAdmin(), 'audit_logs/a1'))));
test('الأدمن لا يكتب في audit_logs من الواجهة', () => assertFails(setDoc(doc(asAdmin(), 'audit_logs/a2'), { action: 'y' })));
