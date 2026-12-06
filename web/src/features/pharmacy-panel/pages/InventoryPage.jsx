import { useState } from 'react';
import { inventoryRows } from '../../../core/demo/demoData';
import { Badge } from '../../../shared/components/Badge';
import { Icon } from '../../../shared/icons/Icon';
import '../../../shared/components/DataTable.css';
import './InventoryPage.css';

/** مخزون الصيدلية: بحث + حالة الكمية (تجريبي). التعديل الفعلي في المرحلة 5. */
export default function InventoryPage() {
  const [q, setQ] = useState('');
  const rows = inventoryRows.filter((r) => `${r.name} ${r.generic}`.includes(q.trim()));
  const tone = (n) => (n < 10 ? 'danger' : n < 20 ? 'warning' : 'success');
  const label = (n) => (n < 10 ? 'منخفض' : n < 20 ? 'محدود' : 'متوفر');

  return (
    <>
      <h1>المخزون</h1>
      <label className="inv__search">
        <Icon name="search" size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في المخزون" aria-label="بحث في المخزون" />
      </label>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>الدواء</th><th>المادة الفعالة</th><th>السعر</th><th>الكمية</th><th>الحالة</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.name}</strong></td><td className="muted">{r.generic}</td>
                <td className="num">{r.price.toLocaleString('ar-EG')} ج.م</td>
                <td className="num">{r.qty.toLocaleString('ar-EG')}</td>
                <td><Badge tone={tone(r.qty)}>{label(r.qty)}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
