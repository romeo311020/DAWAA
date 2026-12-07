import { Icon } from '../icons/Icon';
import './CenterState.css';

/** حالة في منتصف الصفحة: فارغ / خطأ / غير موجود / تحميل. */
export function CenterState({ title, icon, children }) {
  return (
    <div className="center-state page-enter">
      {icon && <span className="center-state__icon"><Icon name={icon} size={30} /></span>}
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}
