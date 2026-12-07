import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { isFirebaseConfigured } from '../../core/firebase';
import { fetchPharmaciesByStatus } from '../../core/data/pharmacyService';
import { fetchAdminOverview } from '../../core/data/adminService';
import { Badge } from '../../shared/components/Badge';
import { StatCard } from '../../shared/components/StatCard';
import { Icon } from '../../shared/icons/Icon';
import { Notice } from '../../shared/components/Notice';
import { Skeleton } from '../../shared/components/Skeleton';
import NotConfiguredPage from '../system/NotConfiguredPage';
import '../../shared/components/DataTable.css';
import './AdminHome.css';

/** رئيسية الإدارة: مؤشرات وطلبات ونشاط من Firestore. */
export default function AdminHome() {
  const overview = useQuery({ queryKey: ['admin-overview'], queryFn: fetchAdminOverview, enabled: isFirebaseConfigured });
  const pend = useQuery({ queryKey: ['admin-pharmacies', 'pending'], queryFn: () => fetchPharmaciesByStatus('pending'), enabled: isFirebaseConfigured });
  const pendingPharmacies = isFirebaseConfigured
    ? (pend.data || []).slice(0, 5).map((p) => ({
      id: p.id, name: p.name, owner: p.private?.licenseNumber || '-', area: p.address?.city || '',
      date: p.createdAt?.toDate?.() ? p.createdAt.toDate().toLocaleDateString('ar-EG') : '—',
    }))
    : [];

  if (!isFirebaseConfigured) return <NotConfiguredPage />;

  return (
    <>
      <h1>لوحة التحكم</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', marginBlockStart: 16 }}>
        {overview.isLoading ? [0, 1, 2, 3].map((n) => <Skeleton key={n} style={{ height: 100 }} />)
          : overview.data?.stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>
      {(overview.error || pend.error) && <Notice icon="alert">تعذّر تحميل بيانات لوحة الإدارة من Firestore.</Notice>}

      <div className="adm">
        <section>
          <div className="section-title">
            <h2>طلبات انضمام صيدليات</h2>
            <Link to="/admin/pharmacies">الكل <Icon name="chevron-left" size={16} /></Link>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>الصيدلية</th><th>الترخيص</th><th>المنطقة</th><th>التاريخ</th><th /></tr></thead>
              <tbody>
                {pendingPharmacies.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td><td>{p.owner}</td><td>{p.area}</td>
                    <td><Badge tone="warning">{p.date}</Badge></td>
                    <td><Link to="/admin/pharmacies" className="btn btn--primary btn--sm">مراجعة</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!pend.isLoading && !pendingPharmacies.length && <p className="muted">لا توجد طلبات صيدليات معلّقة.</p>}
        </section>

        <section>
          <div className="section-title"><h2>آخر النشاط</h2></div>
          <ul className="feed">
            {(overview.data?.activity || []).map((e) => (
              <li key={e.id} className="feed__item">
                <span className="feed__icon"><Icon name={e.icon} size={18} /></span>
                <div><p>{e.text}</p><span className="muted feed__time">{e.time}</span></div>
              </li>
            ))}
          </ul>
          {!overview.isLoading && !overview.data?.activity.length && <p className="muted">لا توجد أحداث مسجلة بعد.</p>}
        </section>
      </div>
    </>
  );
}
