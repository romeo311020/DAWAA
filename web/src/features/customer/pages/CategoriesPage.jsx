import { Link } from 'react-router-dom';
import { useMarket } from '../../../core/data/useMarket';
import { Icon } from '../../../shared/icons/Icon';
import { LoginGate } from '../components/LoginGate';
import './CategoriesPage.css';

/** كل أنواع الأدوية: بطاقة لكل تصنيف مع عدد الأدوية، والضغط يفتح الرئيسية مفلترة. */
export default function CategoriesPage() {
  const { categories, medicines, needsLogin } = useMarket();
  if (needsLogin) return <LoginGate />;
  return (
    <>
      <div className="section-title" style={{ marginBlockStart: 0 }}><h2>الأنواع والوصف</h2></div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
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
