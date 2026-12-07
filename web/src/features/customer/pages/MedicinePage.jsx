import { Link, useParams } from 'react-router-dom';
import { useCartStore } from '../../../core/cart/cartStore';
import { useMarket } from '../../../core/data/useMarket';
import { stockLabel, stockTone } from '../../../core/data/stock';
import { useLocationStore, formatKm, distanceKm } from '../../../core/geo/geo';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { CenterState } from '../../../shared/components/CenterState';
import { Icon } from '../../../shared/icons/Icon';
import { LoginGate } from '../components/LoginGate';
import { Notice } from '../../../shared/components/Notice';
import NotConfiguredPage from '../../system/NotConfiguredPage';
import './MedicinePage.css';

/** تفاصيل دواء: معلومات تعريفية + جدول العروض في الصيدليات (مرتبة بالسعر). */
export default function MedicinePage() {
  const { id } = useParams();
  const add = useCartStore((s) => s.add);
  const { medicineById, categoryOf, offersFor, loading, needsLogin, needsConfiguration, error } = useMarket();
  const coords = useLocationStore((s) => s.coords);
  const medicine = medicineById(id);

  if (needsConfiguration) return <NotConfiguredPage />;
  if (needsLogin) return <LoginGate />;
  if (loading) return <div className="center-state" aria-busy="true"><span className="muted">جارٍ التحميل…</span></div>;
  if (error) return <Notice icon="alert">تعذّر تحميل بيانات الدواء من قاعدة البيانات.</Notice>;

  if (!medicine) {
    return (
      <CenterState title="الدواء غير موجود" icon="search">
        <Link to="/" className="btn btn--primary">العودة للأدوية</Link>
      </CenterState>
    );
  }

  const cat = categoryOf(medicine.category);
  const offers = offersFor(id);

  return (
    <div className="mp">
      <Link to="/" className="mp__back"><Icon name="chevron-right" size={18} /> كل الأدوية</Link>

      <header className="mp__head">
        <span className="mp__icon"><Icon name={cat?.icon || 'pill'} size={34} /></span>
        <div className="mp__title">
          <h1>{medicine.name}</h1>
          <p className="muted">{medicine.generic}</p>
          <div className="row" style={{ gap: 8, marginBlockStart: 8 }}>
            <Badge>{medicine.form}</Badge>
            {cat && <Badge tone="success">{cat.name}</Badge>}
            {medicine.rx && <Badge tone="danger">بوصفة طبية</Badge>}
          </div>
        </div>
      </header>

      <p className="mp__about">{medicine.about}</p>

      <div className="section-title"><h2>التوفر والأسعار</h2></div>
      {!offers.length && <p className="muted">لا توجد صيدليات تعرض هذا الدواء حاليًا.</p>}
      <ul className="offers">
        {offers.map((o, i) => (
          <li key={o.pharmacyId} className={`offer ${i === 0 ? 'offer--best' : ''}`}>
            <div className="offer__main">
              <strong>{o.pharmacy.name}</strong>
              <span className="muted offer__area"><Icon name="pin" size={14} /> {o.pharmacy.area}</span>
            </div>
            <Badge tone={stockTone[o.stock]}>{stockLabel[o.stock]}</Badge>
            {coords && o.pharmacy.geo && <Badge><Icon name="pin" size={13} /> {formatKm(distanceKm(coords, o.pharmacy.geo))}</Badge>}
            {i === 0 && o.stock !== 'out' && <Badge tone="accent">الأقل سعرًا</Badge>}
            <strong className="offer__price num">{o.price.toLocaleString('ar-EG')} ج.م</strong>
            <Button
              className="btn--sm"
              disabled={o.stock === 'out'}
              onClick={() => add({ medicineId: medicine.id, name: medicine.name, pharmacyId: o.pharmacyId, pharmacyName: o.pharmacy.name, price: o.price })}
            >
              <Icon name="plus" size={16} /> للسلة
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
