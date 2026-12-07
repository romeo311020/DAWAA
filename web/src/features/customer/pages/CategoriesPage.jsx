import { Link } from 'react-router-dom';
import { useMarket } from '../../../core/data/useMarket';
import { Icon } from '../../../shared/icons/Icon';
import { CenterState } from '../../../shared/components/CenterState';
import { Notice } from '../../../shared/components/Notice';
import { Skeleton } from '../../../shared/components/Skeleton';
import { LoginGate } from '../components/LoginGate';
import NotConfiguredPage from '../../system/NotConfiguredPage';
import './CategoriesPage.css';

/** كل أنواع الأدوية: بطاقة لكل تصنيف مع عدد الأدوية، والضغط يفتح الرئيسية مفلترة. */
export default function CategoriesPage() {
  const { categories, medicines, needsLogin, needsConfiguration, loading, error } = useMarket();
  if (needsConfiguration) return <NotConfiguredPage />;
  if (needsLogin) return <LoginGate />;
  if (loading) return <Skeleton style={{ height: 180 }} />;
  if (error) return <Notice icon="alert">تعذّر تحميل التصنيفات من قاعدة البيانات.</Notice>;
  if (!categories.length) return <CenterState title="لا توجد تصنيفات منشورة بعد" icon="grid" />;
  return (
    <>
      <div className="section-title" style={{ marginBlockStart: 0 }}><h2>الأنواع والوصف</h2></div>
      <div className="grid stagger" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {categories.map((c) => {
          const n = medicines.filter((m) => m.category === c.id).length;
          return (
            <Link key={c.id} to={`/?cat=${c.id}`} className="catcard">
              <span className="catcard__icon"><Icon name={c.icon} size={28} /></span>
              <div className="catcard__body">
                <h3>{c.name}</h3>
                <p className="muted">{c.blurb}</p>
              </div>
              <span className="catcard__count num">{n.toLocaleString('ar-EG')}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
