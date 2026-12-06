import { Icon } from '../icons/Icon';
import './StatCard.css';

/** بطاقة مؤشر رقمي بطابع لوحة النتائج الرياضية. */
export function StatCard({ label, value, icon, hint }) {
  return (
    <div className="stat">
      <span className="stat__icon"><Icon name={icon} size={22} /></span>
      <div className="stat__body">
        <strong className="stat__value num">{Number(value).toLocaleString('ar-EG')}</strong>
        <span className="stat__label">{label}</span>
        {hint && <span className="stat__hint">{hint}</span>}
      </div>
    </div>
  );
}
