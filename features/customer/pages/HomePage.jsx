import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ar } from '../../../core/i18n/ar';
import { isFirebaseConfigured } from '../../../core/firebase';
import { useMarket } from '../../../core/data/useMarket';
import { useLocationStore } from '../../../core/geo/geo';
import { rankPharmacies } from '../../../core/geo/rankPharmacies';
import { Skeleton } from '../../../shared/components/Skeleton';
import { LocationBar } from '../components/LocationBar';
import { Notice } from '../../../shared/components/Notice';
import { Icon } from '../../../shared/icons/Icon';
import { Hero } from '../components/Hero';
import { CategoryStrip } from '../components/CategoryStrip';
import { MedicineCard } from '../components/MedicineCard';
import { PharmacyCard } from '../components/PharmacyCard';
import { LoginGate } from '../components/LoginGate';
import { HowItWorks } from '../components/HowItWorks';

const norm = (s) => s.toLowerCase().trim();

/** الصفحة الرئيسية: بحث + تصنيفات + أدوية + صيدليات + طريقة العمل. */
export default function HomePage() {
  const { categories, medicines, pharmacies, summary, categoryOf, loading, error, needsLogin } = useMarket();
  const coords = useLocationStore((s) => s.coords);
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
    [q, cat, medicines],
  );

  const nearest = rankPharmacies({ pharmacies, coords }).slice(0, 3);

  const stats = [
    { label: 'دواء', value: medicines.length },
    { label: 'صيدلية', value: pharmacies.length },
    { label: 'تصنيف', value: categories.length },
  ];

  return (
    <div className="home">
      {!isFirebaseConfigured && <Notice tone="info" style={{ marginBlockEnd: 16 }}>{ar.demoNotice}</Notice>}

      <Hero query={q} onQuery={(v) => setParam('q', v)} stats={stats} />

      {needsLogin ? <LoginGate /> : <>
      <div className="section-title"><h2>تصفّح حسب النوع</h2></div>
      <CategoryStrip categories={categories} active={cat} onSelect={(v) => setParam('cat', v)} />

      <div className="section-title">
        <h2>{q || cat ? `النتائج (${list.length.toLocaleString('ar-EG')})` : 'الأكثر بحثًا'}</h2>
      </div>
      {error && <Notice style={{ marginBlockEnd: 12 }} icon="alert">تعذّر تحميل البيانات. تحقق من الاتصال وحاول مرة أخرى.</Notice>}
      {loading ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} style={{ height: 190 }} />)}
        </div>
      ) : list.length ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
          {list.map((m) => <MedicineCard key={m.id} medicine={m} category={categoryOf(m.category)} summary={summary(m.id)} />)}
        </div>
      ) : (
        <div className="muted" style={{ padding: 32, textAlign: 'center' }}>
          <Icon name="search" size={28} />
          <p>لا توجد نتائج مطابقة. جرّب اسمًا آخر أو المادة الفعالة.</p>
        </div>
      )}

      <div className="section-title">
        <h2>صيدليات قريبة منك</h2>
        <Link to="/nearby">عرض الكل مع التوفر <Icon name="chevron-left" size={16} /></Link>
      </div>
      <LocationBar />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', marginBlockStart: 12 }}>
        {nearest.map((r) => <PharmacyCard key={r.pharmacy.id} {...r} />)}
      </div>

      </>}

      <HowItWorks />
    </div>
  );
}
