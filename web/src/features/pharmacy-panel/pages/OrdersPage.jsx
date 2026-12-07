import { useQuery } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../../../core/firebase';
import { useAuthStore } from '../../../core/auth/authStore';
import { fetchOwnOrders } from '../../../core/data/pharmacyService';
import { describeOrderStatus, formatOrderDate } from '../../../core/data/orderStatus';
import { Badge } from '../../../shared/components/Badge';
import { Notice } from '../../../shared/components/Notice';
import { Skeleton } from '../../../shared/components/Skeleton';
import { CenterState } from '../../../shared/components/CenterState';
import NotConfiguredPage from '../../system/NotConfiguredPage';
import '../../../shared/components/DataTable.css';

/** طلبات الصيدلية المقروءة من Firestore. */
export default function OrdersPage() {
  const pharmacyId = useAuthStore((s) => s.pharmacyId);
  const orders = useQuery({ queryKey: ['own-orders', pharmacyId], queryFn: () => fetchOwnOrders(pharmacyId), enabled: Boolean(isFirebaseConfigured && pharmacyId) });
  if (!isFirebaseConfigured) return <NotConfiguredPage />;
  if (!pharmacyId) return <CenterState title="لا توجد صيدلية مرتبطة بهذا الحساب" icon="pharmacy" />;

  const rows = orders.data || [];

  return (
    <>
      <h1>الطلبات</h1>
      {orders.error && <Notice icon="alert">تعذّر تحميل الطلبات من Firestore.</Notice>}
      {orders.isLoading ? <Skeleton style={{ height: 180 }} /> : rows.length ? (
        <div className="table-wrap" style={{ marginBlockStart: 16 }}>
          <table className="table">
            <thead><tr><th>رقم الطلب</th><th>الأصناف</th><th>الإجمالي</th><th>الوقت</th><th>الحالة</th></tr></thead>
            <tbody>{rows.map((order) => {
              const status = describeOrderStatus(order.status);
              return (
                <tr key={order.id}>
                  <td className="num">{order.id.slice(-6)}</td>
                  <td className="num">{Array.isArray(order.items) ? order.items.length.toLocaleString('ar-EG') : '—'}</td>
                  <td className="num">{Number(order.total || 0).toLocaleString('ar-EG')} ج.م</td>
                  <td className="muted">{formatOrderDate(order.createdAt)}</td>
                  <td><Badge tone={status.tone}>{status.label}</Badge></td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      ) : <p className="muted" style={{ marginBlockStart: 16 }}>لا توجد طلبات مسجلة في قاعدة البيانات.</p>}
    </>
  );
}
