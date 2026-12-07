import { useState } from 'react';
import { licenseUrl } from '../../../core/data/pharmacyService';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Icon } from '../../../shared/icons/Icon';
import './PharmacyReviewCard.css';

const TAB = { pending: 'قيد المراجعة', approved: 'معتمدة', suspended: 'موقوفة', rejected: 'مرفوضة' };

/** بطاقة مراجعة صيدلية: بياناتها ورخصتها وموقعها وأزرار القرار حسب الحالة. */
export function PharmacyReviewCard({ pharmacy: p, tab, busy, onAction }) {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('');
  const [licErr, setLicErr] = useState('');
  const a = p.address || {};
  const pr = p.private || {};

  async function openLicense() {
    setLicErr('');
    try { window.open(await licenseUrl(pr.licenseImagePath), '_blank', 'noopener'); }
    catch { setLicErr('تعذّر فتح ملف الرخصة.'); }
  }

  return (
    <article className="rv">
      <header className="rv__head">
        <span className="rv__icon"><Icon name="pharmacy" size={24} /></span>
        <div className="rv__title">
          <h3>{p.name}</h3>
          <span className="muted">{[a.governorate, a.city, a.street].filter(Boolean).join(' - ')}</span>
        </div>
        <Badge tone={tab === 'approved' ? 'success' : tab === 'pending' ? 'warning' : 'danger'}>{TAB[tab]}</Badge>
      </header>

      <dl className="rv__facts">
        <div><dt>الهاتف</dt><dd dir="ltr">{p.phone}</dd></div>
        <div><dt>رقم الترخيص</dt><dd dir="ltr">{pr.licenseNumber || '-'}</dd></div>
        <div>
          <dt>الموقع</dt>
          <dd>{a.geo ? <a href={`https://www.google.com/maps?q=${a.geo.lat},${a.geo.lng}`} target="_blank" rel="noopener noreferrer">عرض على الخريطة</a> : <span className="muted">لم يحدد</span>}</dd>
        </div>
      </dl>
      {pr.rejectionReason && <p className="muted">سبب الرفض: {pr.rejectionReason}</p>}
      {licErr && <p className="field__error">{licErr}</p>}

      <div className="rv__actions">
        {pr.licenseImagePath && <Button variant="ghost" className="btn--sm" onClick={openLicense}><Icon name="file" size={15} /> عرض الرخصة</Button>}
        {tab === 'pending' && !rejecting && (<>
          <Button className="btn--sm" disabled={busy} onClick={() => onAction('approve')}><Icon name="check" size={15} /> اعتماد</Button>
          <Button variant="danger" className="btn--sm" disabled={busy} onClick={() => setRejecting(true)}><Icon name="close" size={15} /> رفض</Button>
        </>)}
        {tab === 'approved' && <Button variant="danger" className="btn--sm" disabled={busy} onClick={() => onAction('suspend')}>إيقاف</Button>}
        {tab === 'suspended' && <Button className="btn--sm" disabled={busy} onClick={() => onAction('reactivate')}>إعادة تفعيل</Button>}
      </div>

      {rejecting && (
        <form className="rv__reject" onSubmit={(e) => { e.preventDefault(); if (reason.trim().length >= 3) { onAction('reject', reason.trim()); setRejecting(false); } }}>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="سبب الرفض (إلزامي)" aria-label="سبب الرفض" autoFocus />
          <Button type="submit" variant="danger" className="btn--sm" disabled={reason.trim().length < 3 || busy}>تأكيد الرفض</Button>
          <Button type="button" variant="ghost" className="btn--sm" onClick={() => setRejecting(false)}>إلغاء</Button>
        </form>
      )}
    </article>
  );
}
