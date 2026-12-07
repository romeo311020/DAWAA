import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../../../core/firebase';
import { useAuthStore } from '../../../core/auth/authStore';
import { useMarket } from '../../../core/data/useMarket';
import { addInventoryItem, fetchOwnInventory, updateInventoryItem } from '../../../core/data/pharmacyService';
import { inventoryRows } from '../../../core/demo/demoData';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Notice } from '../../../shared/components/Notice';
import { Icon } from '../../../shared/icons/Icon';
import '../../../shared/components/DataTable.css';
import './InventoryPage.css';

const TONE = { in_stock: 'success', low: 'warning', out_of_stock: 'danger' };
const LABEL = { in_stock: 'متوفر', low: 'محدود', out_of_stock: 'نفد' };

/** مخزون الصيدلية: إضافة دواء من الكتالوج وتعديل السعر والكمية. التوفر يُحسب تلقائيًا من الكمية. */
export default function InventoryPage() {
  const pharmacyId = useAuthStore((s) => s.pharmacyId);
  const qc = useQueryClient();
  const { medicines } = useMarket();
  const [q, setQ] = useState('');
  const [draft, setDraft] = useState({ medicineId: '', price: '', quantity: '' });
  const [edits, setEdits] = useState({});

  const inv = useQuery({ queryKey: ['own-inventory', pharmacyId], queryFn: () => fetchOwnInventory(pharmacyId), enabled: Boolean(isFirebaseConfigured && pharmacyId) });
  const refresh = () => { qc.invalidateQueries({ queryKey: ['own-inventory'] }); qc.invalidateQueries({ queryKey: ['inventory'] }); };
  const add = useMutation({ mutationFn: addInventoryItem, onSuccess: () => { setDraft({ medicineId: '', price: '', quantity: '' }); refresh(); } });
  const save = useMutation({ mutationFn: ({ id, ...v }) => updateInventoryItem(id, v), onSuccess: (_, v) => { setEdits(({ [v.id]: _x, ...rest }) => rest); refresh(); } });

  if (!isFirebaseConfigured || !pharmacyId) {
    return (
      <>
        <h1>المخزون</h1>
        <Notice tone="info" style={{ marginBlock: 12 }}>عرض تجريبي. يعمل المخزون الحقيقي بعد ربط Firebase واعتماد الصيدلية.</Notice>
        <div className="table-wrap">
          <table className="table"><tbody>{inventoryRows.map((r) => <tr key={r.id}><td><strong>{r.name}</strong></td><td className="num">{r.price} ج.م</td><td className="num">{r.qty}</td></tr>)}</tbody></table>
        </div>
      </>
    );
  }

  const nameOf = (id) => medicines.find((m) => m.id === id)?.name || id;
  const taken = new Set((inv.data || []).map((r) => r.medicineId));
  const rows = (inv.data || []).filter((r) => nameOf(r.medicineId).includes(q.trim()));
  const price = Number(draft.price);
  const qty = Number(draft.quantity);
  const valid = draft.medicineId && price >= 0 && draft.price !== '' && Number.isInteger(qty) && qty >= 0 && draft.quantity !== '';

  return (
    <>
      <h1>المخزون</h1>

      <form className="inv__add" onSubmit={(e) => { e.preventDefault(); if (valid) add.mutate({ pharmacyId, medicineId: draft.medicineId, price, quantity: qty }); }}>
        <select value={draft.medicineId} onChange={(e) => setDraft({ ...draft, medicineId: e.target.value })} aria-label="الدواء">
          <option value="">اختر دواءً لإضافته</option>
          {medicines.filter((m) => !taken.has(m.id)).map((m) => <option key={m.id} value={m.id}>{m.name} - {m.generic}</option>)}
        </select>
        <input type="number" min="0" step="0.5" placeholder="السعر" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} aria-label="السعر" />
        <input type="number" min="0" step="1" placeholder="الكمية" value={draft.quantity} onChange={(e) => setDraft({ ...draft, quantity: e.target.value })} aria-label="الكمية" />
        <Button type="submit" disabled={!valid || add.isPending}><Icon name="plus" size={16} /> إضافة</Button>
      </form>
      {(add.error || save.error) && <Notice icon="alert" style={{ marginBottom: 12 }}>{(add.error || save.error).message}</Notice>}

      <label className="inv__search">
        <Icon name="search" size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في المخزون" aria-label="بحث في المخزون" />
      </label>

      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>الدواء</th><th>السعر (ج.م)</th><th>الكمية</th><th>الحالة</th><th /></tr></thead>
          <tbody>
            {rows.map((r) => {
              const e = edits[r.id] || { price: r.price, quantity: r.quantity };
              const dirty = e.price !== r.price || e.quantity !== r.quantity;
              return (
                <tr key={r.id}>
                  <td><strong>{nameOf(r.medicineId)}</strong></td>
                  <td><input className="inv__num num" type="number" min="0" step="0.5" value={e.price} onChange={(ev) => setEdits({ ...edits, [r.id]: { ...e, price: Number(ev.target.value) } })} aria-label="السعر" /></td>
                  <td><input className="inv__num num" type="number" min="0" step="1" value={e.quantity} onChange={(ev) => setEdits({ ...edits, [r.id]: { ...e, quantity: Math.trunc(Number(ev.target.value)) } })} aria-label="الكمية" /></td>
                  <td><Badge tone={TONE[r.availability]}>{LABEL[r.availability]}</Badge></td>
                  <td><Button className="btn--sm" disabled={!dirty || save.isPending} onClick={() => save.mutate({ id: r.id, price: e.price, quantity: e.quantity })}>حفظ</Button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!inv.isLoading && !rows.length && <p className="muted" style={{ padding: 24, textAlign: 'center' }}>لا توجد أصناف بعد. أضف أول دواء من الأعلى ليظهر للعملاء.</p>}
    </>
  );
}
