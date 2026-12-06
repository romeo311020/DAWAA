import { Link } from 'react-router-dom';
import { orderStatus, pharmacyOrders, pharmacyStats } from '../../core/demo/demoData';
import { Badge } from '../../shared/components/Badge';
import { StatCard } from '../../shared/components/StatCard';
import { Icon } from '../../shared/icons/Icon';
import '../../shared/components/DataTable.css';

/** رئيسية الصيدلية: مؤشرات سريعة + آخر الطلبات (بيانات تجريبية). */
export default function PharmacyHome() {
  return (
    <>
      <h1>نظرة عامة</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', marginBlockStart: 16 }}>
        {pharmacyStats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="section-title">
        <h2>آخر الطلبات</h2>
        <Link to="/pharmacy/orders">عرض الكل <Icon name="chevron-left" size={16} /></Link>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>الرقم</th><th>العميل</th><th>الأصناف</th><th>الإجمالي</th><th>الحالة</th></tr></thead>
          <tbody>
            {pharmacyOrders.slice(0, 4).map((o) => (
              <tr key={o.id}>
                <td className="num">{o.id}</td><td>{o.customer}</td>
                <td className="num">{o.items.toLocaleString('ar-EG')}</td>
                <td className="num">{o.total.toLocaleString('ar-EG')} ج.م</td>
                <td><Badge tone={orderStatus[o.status].tone}>{orderStatus[o.status].label}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
