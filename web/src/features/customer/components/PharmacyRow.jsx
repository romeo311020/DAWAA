import { Badge } from '../../../shared/components/Badge';
import { Icon } from '../../../shared/icons/Icon';
import './PharmacyRow.css';

/** بطاقة صيدلية: الاسم والمنطقة والعنوان وساعات العمل وحالة الفتح. */
export function PharmacyRow({ pharmacy: p }) {
  return (
    <article className="ph">
      <span className="ph__icon"><Icon name="pharmacy" size={24} /></span>
      <div className="ph__body">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h3>{p.name}</h3>
          <Badge tone={p.open ? 'success' : 'danger'}>{p.open ? 'مفتوحة' : 'مغلقة'}</Badge>
        </div>
        <p className="ph__line"><Icon name="pin" size={15} /> {p.area} - {p.address}</p>
        <p className="ph__line"><Icon name="clock" size={15} /> {p.hours}</p>
      </div>
    </article>
  );
}
