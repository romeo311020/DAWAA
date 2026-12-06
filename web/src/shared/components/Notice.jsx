import { Icon } from '../icons/Icon';
import './Notice.css';

/** تنبيه ثابت (مثل التنبيه الطبي). tone: warning | info */
export function Notice({ children, style, tone = 'warning', icon = 'info' }) {
  return (
    <p className={`notice notice--${tone}`} style={style}>
      <Icon name={icon} size={18} />
      <span>{children}</span>
    </p>
  );
}
