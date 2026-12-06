import { orderStatus, pharmacyOrders } from '../../../core/demo/demoData';
import { Badge } from '../../../shared/components/Badge';
import { Icon } from '../../../shared/icons/Icon';
import '../../../shared/components/DataTable.css';

/** طلبات الصيدلية: الحالة والوقت (تجريبي إلى حين المرحلة 7). */
export default function OrdersPage() {
  return (
    <>
      <h1>الطلبات</h1>
      <div className="table-wrap" style={{ marginBlockStart: 16 }}>
        <table className="table">
          <thead><tr><th>الرقم</th><th>العميل</th><th>الأصناف</th><th>الإجمالي</th><th>الوقت</th><th>الحالة</th></tr></thead>
          <tbody>
            {pharmacyOrders.map((o) => (
              <tr key={o.id}>
                <td className="num">{o.id}</td><td>{o.customer}</td>
                <td className="num">{o.items.toLocaleString('ar-EG')}</td>
                <td className="num">{o.total.toLocaleString('ar-EG')} ج.م</td>
                <td className="muted"><Icon name="clock" size={14} /> {o.time}</td>
                <td><Badge tone={orderStatus[o.status].tone}>{orderStatus[o.status].label}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
