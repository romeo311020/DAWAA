import { Link } from 'react-router-dom';
import { Badge } from '../../../shared/components/Badge';
import { Icon } from '../../../shared/icons/Icon';
import './MedicineCard.css';

/** بطاقة دواء في الشبكة: الاسم والتصنيف وأقل سعر وعدد الصيدليات. */
export function MedicineCard({ medicine: m, category: cat, summary }) {
  const { count, min } = summary;
  return (
    <Link to={`/medicine/${m.id}`} className="med">
      <div className="med__top">
        <span className="med__icon"><Icon name={cat?.icon || 'pill'} size={24} /></span>
        {m.rx && <Badge tone="danger">بوصفة طبية</Badge>}
      </div>
      <h3 className="med__name">{m.name}</h3>
      <p className="med__generic muted">{m.generic}</p>
      <div className="row med__tags">
        <Badge>{m.form}</Badge>
        <Badge tone={count ? 'success' : 'danger'}>{count ? `${count.toLocaleString('ar-EG')} صيدليات` : 'غير متوفر'}</Badge>
      </div>
      <div className="med__foot">
        <span className="muted">يبدأ من</span>
        <strong className="med__price num">{min != null ? `${min.toLocaleString('ar-EG')} ج.م` : '-'}</strong>
      </div>
    </Link>
  );
}
