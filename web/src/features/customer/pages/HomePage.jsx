import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ar } from '../../../core/i18n/ar';
import { isFirebaseConfigured } from '../../../core/firebase';
import { categories, medicines, pharmacies } from '../../../core/demo/demoData';
import { Notice } from '../../../shared/components/Notice';
import { Icon } from '../../../shared/icons/Icon';
import { Hero } from '../components/Hero';
import { CategoryStrip } from '../components/CategoryStrip';
import { MedicineCard } from '../components/MedicineCard';
import { PharmacyRow } from '../components/PharmacyRow';
import { HowItWorks } from '../components/HowItWorks';

const norm = (s) => s.toLowerCase().trim();

/** الصفحة الرئيسية: بحث + تصنيفات + أدوية + صيدليات + طريقة العمل. */
export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(
    () =>
      medicines.filter(
        (m) => (!cat || m.category === cat) && (!q || norm(`${m.name} ${m.generic}`).includes(norm(q))),
      ),
    [q, cat],
  );

  const stats = [
    { label: 'دواء', value: medicines.length },
    { label: 'صيدلية', value: pharmacies.length },
    { label: 'تصنيف', value: categories.length },
  ];

  return (
    <div className="home">
      {!isFirebaseConfigured && <Notice tone="info" style={{ marginBlockEnd: 16 }}>{ar.demoNotice}</Notice>}

      <Hero query={q} onQuery={(v) => setParam('q', v)} stats={stats} />

      <div className="section-title"><h2>تصفّح حسب النوع</h2></div>
      <CategoryStrip active={cat} onSelect={(v) => setParam('cat', v)} />

      <div className="section-title">
        <h2>{q || cat ? `النتائج (${list.length.toLocaleString('ar-EG')})` : 'الأكثر بحثًا'}</h2>
      </div>
      {list.length ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
          {list.map((m) => <MedicineCard key={m.id} medicine={m} />)}
        </div>
      ) : (
        <div className="muted" style={{ padding: 32, textAlign: 'center' }}>
          <Icon name="search" size={28} />
          <p>لا توجد نتائج مطابقة. جرّب اسمًا آخر أو المادة الفعالة.</p>
        </div>
      )}

      <div className="section-title">
        <h2>صيدليات قريبة</h2>
        <Link to="/categories">كل الأنواع <Icon name="chevron-left" size={16} /></Link>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {pharmacies.slice(0, 3).map((p) => <PharmacyRow key={p.id} pharmacy={p} />)}
      </div>

      <HowItWorks />
    </div>
  );
}
