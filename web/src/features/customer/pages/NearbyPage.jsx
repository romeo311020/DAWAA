import { useMemo, useState } from 'react';
import { useMarket } from '../../../core/data/useMarket';
import { useCartStore } from '../../../core/cart/cartStore';
import { useLocationStore } from '../../../core/geo/geo';
import { rankPharmacies } from '../../../core/geo/rankPharmacies';
import { Badge } from '../../../shared/components/Badge';
import { Skeleton } from '../../../shared/components/Skeleton';
import { Icon } from '../../../shared/icons/Icon';
import { LocationBar } from '../components/LocationBar';
import { PharmacyCard } from '../components/PharmacyCard';
import { LoginGate } from '../components/LoginGate';
import { Notice } from '../../../shared/components/Notice';
import NotConfiguredPage from '../../system/NotConfiguredPage';
import './NearbyPage.css';

const RADII = [0, 2, 5, 10];

/** الصيدليات القريبة: حسب موقعك، مع معرفة هل الدواء المطلوب متوفر في كل صيدلية. */
export default function NearbyPage() {
  const { medicines, pharmacies, offersFor, loading, needsLogin, needsConfiguration, error } = useMarket();
  const coords = useLocationStore((s) => s.coords);
  const add = useCartStore((s) => s.add);
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState(null);
  const [radius, setRadius] = useState(0);

  const suggestions = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s || picked) return [];
    return medicines.filter((m) => `${m.name} ${m.generic}`.toLowerCase().includes(s)).slice(0, 6);
  }, [q, picked, medicines]);

  const offers = picked ? offersFor(picked.id) : null;
  const list = rankPharmacies({ pharmacies, coords, offers, radiusKm: radius });
  if (needsConfiguration) return <NotConfiguredPage />;
  if (needsLogin) return <LoginGate />;
  const found = picked ? list.filter((r) => r.state && r.state !== 'out').length : 0;

  return (
    <div className="nb">
      <div className="section-title" style={{ marginBlockStart: 0 }}><h2>الصيدليات القريبة</h2></div>
      <LocationBar />

      {error && <Notice icon="alert">تعذّر تحميل الصيدليات من قاعدة البيانات.</Notice>}

      <div className="nb__search">
        <label className="nb__input">
          <Icon name="pill" size={20} />
          <input
            value={picked ? picked.name : q}
            onChange={(e) => { setPicked(null); setQ(e.target.value); }}
            placeholder="ابحث عن دواء لمعرفة أين يتوفر"
            aria-label="اختر دواء"
          />
          {(picked || q) && (
            <button type="button" aria-label="مسح" onClick={() => { setPicked(null); setQ(''); }}><Icon name="close" size={16} /></button>
          )}
        </label>
        {suggestions.length > 0 && (
          <ul className="nb__sug">
            {suggestions.map((m) => (
              <li key={m.id}>
                <button type="button" onClick={() => { setPicked(m); setQ(''); }}>
                  <strong>{m.name}</strong> <span className="muted">{m.generic}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="nb__filters" role="group" aria-label="نطاق البحث">
        {RADII.map((r) => (
          <button key={r} className={`nb__chip ${radius === r ? 'is-on' : ''}`} onClick={() => setRadius(r)} disabled={r > 0 && !coords}>
            {r === 0 ? 'كل الصيدليات' : `خلال ${r.toLocaleString('ar-EG')} كم`}
          </button>
        ))}
        {picked && <Badge tone={found ? 'success' : 'danger'}>
          {found ? `متوفر في ${found.toLocaleString('ar-EG')} من ${list.length.toLocaleString('ar-EG')} صيدلية` : 'غير متوفر حاليًا في هذا النطاق'}
        </Badge>}
      </div>

      {loading ? (
        <div className="grid"><Skeleton style={{ height: 120 }} /><Skeleton style={{ height: 120 }} /></div>
      ) : list.length ? (
        <div className="grid stagger" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
          {list.map((r) => (
            <PharmacyCard
              key={r.pharmacy.id}
              {...r}
              onAdd={picked && r.offer ? () => add({ medicineId: picked.id, name: picked.name, pharmacyId: r.pharmacy.id, pharmacyName: r.pharmacy.name, price: r.offer.price }) : undefined}
            />
          ))}
        </div>
      ) : (
        <p className="muted" style={{ textAlign: 'center', padding: 32 }}>لا توجد صيدليات ضمن هذا النطاق. وسّع نطاق البحث.</p>
      )}
    </div>
  );
}
