import { ar } from '../../../core/i18n/ar';
import { Icon } from '../../../shared/icons/Icon';
import './Hero.css';

/** هيرو الصفحة الرئيسية: عنوان + مربع بحث + مؤشرات سريعة. */
export function Hero({ query, onQuery, stats }) {
  return (
    <section className="hero">
      <div className="hero__text">
        <span className="hero__kicker"><Icon name="pulse" size={16} /> مباشر من الصيدليات</span>
        <h1 className="hero__title">ابحث عن دوائك واعرف أقرب صيدلية وأقل سعر</h1>
        <p className="hero__sub">{ar.tagline}</p>
      </div>

      <form className="hero__search" role="search" onSubmit={(e) => e.preventDefault()}>
        <Icon name="search" size={22} />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="اكتب اسم الدواء أو المادة الفعالة"
          aria-label="بحث عن دواء"
        />
        <button type="button" className="hero__cam" aria-label="بحث بالصورة (قريبًا)" title="بحث بالصورة (قريبًا)" disabled>
          <Icon name="camera" size={20} />
        </button>
      </form>

      <ul className="hero__stats">
        {stats.map((s) => (
          <li key={s.label}>
            <strong className="num">{s.value.toLocaleString('ar-EG')}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
