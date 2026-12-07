import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../../core/firebase';
import { useAuthStore } from '../../core/auth/authStore';
import { fetchOwnInventory, fetchOwnOrders } from '../../core/data/pharmacyService';
import { describeOrderStatus, formatOrderDate } from '../../core/data/orderStatus';
import { Badge } from '../../shared/components/Badge';
import { StatCard } from '../../shared/components/StatCard';
import { Icon } from '../../shared/icons/Icon';
import { Notice } from '../../shared/components/Notice';
import { Skeleton } from '../../shared/components/Skeleton';
import { CenterState } from '../../shared/components/CenterState';
import NotConfiguredPage from '../system/NotConfiguredPage';
import '../../shared/components/DataTable.css';

/** رئيسية الصيدلية: المخزون والطلبات المسجلة في Firestore. */
export default function PharmacyHome() {
  const pharmacyId = useAuthStore((s) => s.pharmacyId);
  const inventory = useQuery({ queryKey: ['own-inventory', pharmacyId], queryFn: () => fetchOwnInventory(pharmacyId), enabled: Boolean(isFirebaseConfigured && pharmacyId) });
  const orders = useQuery({ queryKey: ['own-orders', pharmacyId], queryFn: () => fetchOwnOrders(pharmacyId), enabled: Boolean(isFirebaseConfigured && pharmacyId) });

  if (!isFirebaseConfigured) return <NotConfiguredPage />;
  if (!pharmacyId) return <CenterState title="لا توجد صيدلية مرتبطة بهذا الحساب" icon="pharmacy" />;

  const orderRows = orders.data || [];
  const inventoryRows = inventory.data || [];
  const status = (value) => describeOrderStatus(value);

  return (
    <>
      <h1>نظرة عامة</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', marginBlockStart: 16 }}>
        {inventory.isLoading || orders.isLoading ? <Skeleton style={{ height: 100 }} /> : <>
          <StatCard label="أصناف المخزون" value={inventoryRows.length} icon="box" />
          <StatCard label="الطلبات" value={orderRows.length} icon="file" />
        </>}
      </div>
      {(inventory.error || orders.error) && <Notice icon="alert">تعذّر تحميل بيانات الصيدلية من Firestore.</Notice>}

      <div className="section-title">
        <h2>آخر الطلبات</h2>
        <Link to="/pharmacy/orders">عرض الكل <Icon name="chevron-left" size={16} /></Link>
      </div>
      {orders.isLoading ? <Skeleton style={{ height: 140 }} /> : orderRows.length ? (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>رقم الطلب</th><th>الأصناف</th><th>الإجمالي</th><th>التاريخ</th><th>الحالة</th></tr></thead>
            <tbody>{orderRows.slice(0, 4).map((order) => (
              <tr key={order.id}>
                <td className="num">{order.id.slice(-6)}</td>
                <td className="num">{Array.isArray(order.items) ? order.items.length.toLocaleString('ar-EG') : '—'}</td>
                <td className="num">{Number(order.total || 0).toLocaleString('ar-EG')} ج.م</td>
                <td>{formatOrderDate(order.createdAt)}</td>
                <td><Badge tone={status(order.status).tone}>{status(order.status).label}</Badge></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p className="muted">لا توجد طلبات مسجلة في قاعدة البيانات.</p>}
    </>
  );
}
