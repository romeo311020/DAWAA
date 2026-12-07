import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Icon } from '../../../shared/icons/Icon';
import { formatKm } from '../../../core/geo/geo';
import { stockLabel, stockTone } from '../../../core/data/stock';
import './PharmacyCard.css';

/**
 * بطاقة صيدلية: المسافة، حالة توفر الدواء المختار، الاتجاهات والاتصال.
 * state: null (لا دواء مختار) | available | low | out
 */
export function PharmacyCard({ pharmacy: p, distance, offer, state, onAdd }) {
  const dir = p.geo ? `https://www.google.com/maps/dir/?api=1&destination=${p.geo.lat},${p.geo.lng}` : null;
  return (
    <article className={`phc ${state === 'out' ? 'phc--out' : ''}`}>
      <span className="phc__icon"><Icon name="pharmacy" size={24} /></span>
      <div className="phc__body">
        <div className="phc__top">
          <h3>{p.name}</h3>
          {distance != null && <Badge tone="accent"><Icon name="pin" size={13} /> {formatKm(distance)}</Badge>}
        </div>
        <p className="phc__line"><Icon name="pin" size={15} /> {[p.governorate, p.area, p.address].filter(Boolean).join(' - ')}</p>
        {p.hours && <p className="phc__line"><Icon name="clock" size={15} /> {p.hours}</p>}

        {state && (
          <div className="phc__stock">
            <Badge tone={stockTone[state]}><Icon name={state === 'out' ? 'close' : 'check'} size={13} /> {stockLabel[state]}</Badge>
            {offer && state !== 'out' && <strong className="num">{offer.price.toLocaleString('ar-EG')} ج.م</strong>}
          </div>
        )}

        <div className="phc__actions">
          {dir && <a className="btn btn--ghost btn--sm" href={dir} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={15} /> الاتجاهات</a>}
          {p.phone && <a className="btn btn--ghost btn--sm" href={`tel:${p.phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} /> اتصال</a>}
          {onAdd && state && state !== 'out' && <Button className="btn--sm" onClick={onAdd}><Icon name="plus" size={15} /> للسلة</Button>}
        </div>
      </div>
    </article>
  );
}
