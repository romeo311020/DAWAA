import { Icon } from '../icons/Icon';
import { CountUp } from './CountUp';
import './StatCard.css';

/** بطاقة مؤشر رقمي بطابع لوحة النتائج الرياضية. */
export function StatCard({ label, value, icon, hint }) {
  return (
    <div className="stat">
      <span className="stat__icon"><Icon name={icon} size={22} /></span>
      <div className="stat__body">
        <strong className="stat__value num"><CountUp value={value} /></strong>
        <span className="stat__label">{label}</span>
        {hint && <span className="stat__hint">{hint}</span>}
      </div>
    </div>
  );
}
