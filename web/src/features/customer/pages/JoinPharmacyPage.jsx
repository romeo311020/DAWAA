import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { auth, isFirebaseConfigured } from '../../../core/firebase';
import { useAuthStore } from '../../../core/auth/authStore';
import { governorates } from '../../../core/data/governorates';
import { fetchMyRequest, submitPharmacyRequest } from '../../../core/data/pharmacyService';
import { useLocationStore } from '../../../core/geo/geo';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Card } from '../../../shared/components/Card';
import { CenterState } from '../../../shared/components/CenterState';
import { Field } from '../../../shared/components/Field';
import { Notice } from '../../../shared/components/Notice';
import { Icon } from '../../../shared/icons/Icon';
import './JoinPharmacyPage.css';

const EMPTY = { name: '', phone: '', licenseNumber: '', governorate: '', city: '', street: '', mapUrl: '' };
const STATUS = {
  pending: { tone: 'warning', text: 'طلبك قيد المراجعة من الإدارة. سنفحص الرخصة والبيانات ثم نفعّل صيدليتك.' },
  approved: { tone: 'success', text: 'تمت الموافقة على صيدليتك.' },
  rejected: { tone: 'danger', text: 'تم رفض الطلب.' },
  suspended: { tone: 'danger', text: 'الصيدلية موقوفة حاليًا. تواصل مع الإدارة.' },
};
const LABEL = { pending: 'قيد المراجعة', approved: 'معتمدة', rejected: 'مرفوضة', suspended: 'موقوفة' };

/** طلب الانضمام كصيدلية: بيانات + رخصة + موقع. الإدارة تفحص الطلب من لوحة التحكم وتعتمده. */
export default function JoinPharmacyPage() {
  const { user, role } = useAuthStore();
  const qc = useQueryClient();
  const { coords, status: geoStatus, request: askLocation } = useLocationStore();
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const mine = useQuery({ queryKey: ['my-pharmacy-request', user?.uid], queryFn: () => fetchMyRequest(user.uid), enabled: Boolean(user && isFirebaseConfigured) });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (!isFirebaseConfigured) {
    return <CenterState title="ربط Firebase مطلوب" icon="pharmacy"><p className="muted">تقديم طلب صيدلية يعمل بعد ضبط إعدادات Firebase.</p></CenterState>;
  }
  if (!user) {
    return (
      <CenterState title="سجّل الدخول لتقديم طلب صيدلية" icon="pharmacy">
        <p className="muted">أنشئ حسابًا أو سجّل الدخول، ثم أرسل بيانات صيدليتك وسنراجعها ونفعّلها.</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link to="/login" state={{ from: { pathname: '/join-pharmacy' } }} className="btn btn--primary">تسجيل الدخول</Link>
          <Link to="/register" className="btn btn--ghost">إنشاء حساب</Link>
        </div>
      </CenterState>
    );
  }

  const req = mine.data;
  if (req || role === 'pharmacy') {
    const st = req?.status || 'approved';
    return (
      <div className="join">
        <Card className="join__status">
          <span className="join__icon"><Icon name="pharmacy" size={30} /></span>
          <div>
            <div className="row"><h2>حالة طلب الصيدلية</h2><Badge tone={STATUS[st].tone}>{LABEL[st]}</Badge></div>
            <p className="muted">{STATUS[st].text}</p>
            {st === 'rejected' && req?.rejectionReason && <Notice icon="alert" style={{ marginBlockStart: 8 }}>السبب: {req.rejectionReason}</Notice>}
          </div>
        </Card>
        {st === 'approved' && (
          <div className="row">
            <Button onClick={async () => { await auth.currentUser.getIdToken(true); qc.invalidateQueries(); }}>تحديث الصلاحيات</Button>
            {role === 'pharmacy' && <Link to="/pharmacy" className="btn btn--accent">فتح لوحة الصيدلية</Link>}
          </div>
        )}
      </div>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (Object.values(form).some((v) => !v.trim())) return setError('أكمل كل الحقول المطلوبة.');
    if (!/^https?:\/\/\S{4,}$/i.test(form.mapUrl.trim())) return setError('أدخل رابط مكان الصيدلية على الخريطة (يبدأ بـ https://).');
    if (!file) return setError('أرفق صورة ترخيص الصيدلية.');
    if (file.size > 5 * 1024 * 1024) return setError('حجم الملف يجب ألا يتجاوز 5 ميجابايت.');
    setBusy(true);
    try {
      await submitPharmacyRequest({ uid: user.uid, form, file, coords });
      await qc.invalidateQueries({ queryKey: ['my-pharmacy-request'] });
    } catch (err) {
      setError(err?.message || 'تعذّر إرسال الطلب. حاول مرة أخرى.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="join">
      <div className="section-title" style={{ marginBlockStart: 0 }}><h2>انضم كصيدلية</h2></div>
      <p className="muted">أرسل بيانات صيدليتك ورخصتها. تفحصها الإدارة من لوحة التحكم، وبعد الاعتماد تظهر صيدليتك للعملاء القريبين منك ويمكنك إدارة مخزونك وأسعارك.</p>

      <Card>
        <form className="join__form" onSubmit={onSubmit} noValidate>
          <Field label="اسم الصيدلية" value={form.name} onChange={set('name')} />
          <Field label="رقم الهاتف" dir="ltr" value={form.phone} onChange={set('phone')} />
          <Field label="رقم الترخيص" dir="ltr" value={form.licenseNumber} onChange={set('licenseNumber')} />
          <div className="field">
            <label className="field__label" htmlFor="gov">المحافظة</label>
            <select id="gov" className="field__input" value={form.governorate} onChange={set('governorate')}>
              <option value="">اختر المحافظة</option>
              {governorates.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <Field label="المدينة / الحي" value={form.city} onChange={set('city')} />
          <Field label="الشارع والعنوان" value={form.street} onChange={set('street')} />
          <Field label="رابط الصيدلية من خرائط جوجل (مشاركة ثم نسخ الرابط)" dir="ltr" placeholder="https://maps.google.com/..." value={form.mapUrl} onChange={set('mapUrl')} />

          <div className="field">
            <label className="field__label" htmlFor="lic">صورة الترخيص (صورة أو PDF حتى 5 ميجابايت)</label>
            <input id="lic" className="field__input join__file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </div>

          <div className="join__geo">
            <Icon name="pin" size={22} />
            <div>
              <strong>{coords ? 'تم تحديد موقع الصيدلية' : 'حدد موقع الصيدلية'}</strong>
              <p className="muted">اضغط وأنت داخل الصيدلية ليظهر موقعها بدقة للعملاء القريبين.</p>
            </div>
            <Button type="button" variant={coords ? 'ghost' : 'accent'} className="btn--sm" onClick={askLocation} disabled={geoStatus === 'asking'}>
              {coords ? 'تحديث' : 'تحديد الموقع'}
            </Button>
          </div>

          {error && <div className="auth__alert" role="alert">{error}</div>}
          <Button type="submit" block disabled={busy}>{busy ? 'جارٍ الإرسال…' : 'إرسال الطلب للمراجعة'}</Button>
        </form>
      </Card>
    </div>
  );
}
