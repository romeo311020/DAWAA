import { Link } from 'react-router-dom';
import { adminStats, pendingPharmacies, recentActivity } from '../../core/demo/demoData';
import { Badge } from '../../shared/components/Badge';
import { Button } from '../../shared/components/Button';
import { StatCard } from '../../shared/components/StatCard';
import { Icon } from '../../shared/icons/Icon';
import '../../shared/components/DataTable.css';
import './AdminHome.css';

/** رئيسية الإدارة: مؤشرات المنصة + طلبات الصيدليات المعلّقة + آخر النشاط (تجريبي). */
export default function AdminHome() {
  return (
    <>
      <h1>لوحة التحكم</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', marginBlockStart: 16 }}>
        {adminStats.map((s) => <StatCard key={s.label} label={s.label} value={s.value} icon={s.icon} hint={s.delta} />)}
      </div>

      <div className="adm">
        <section>
          <div className="section-title">
            <h2>طلبات انضمام صيدليات</h2>
            <Link to="/admin/pharmacies">الكل <Icon name="chevron-left" size={16} /></Link>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>الصيدلية</th><th>المالك</th><th>المنطقة</th><th>التاريخ</th><th /></tr></thead>
              <tbody>
                {pendingPharmacies.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td><td>{p.owner}</td><td>{p.area}</td>
                    <td><Badge tone="warning">{p.date}</Badge></td>
                    <td><Button className="btn--sm" disabled>مراجعة</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="section-title"><h2>آخر النشاط</h2></div>
          <ul className="feed">
            {recentActivity.map((e) => (
              <li key={e.id} className="feed__item">
                <span className="feed__icon"><Icon name={e.icon} size={18} /></span>
                <div><p>{e.text}</p><span className="muted feed__time">{e.time}</span></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
