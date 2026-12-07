import { ar } from '../../../core/i18n/ar';
import { CountUp } from '../../../shared/components/CountUp';
import { Icon } from '../../../shared/icons/Icon';
import './Hero.css';

/** هيرو الصفحة الرئيسية: مشهد ملعب + عنوان قوي + بحث بارز + مؤشرات حية. */
export function Hero({ query, onQuery, stats }) {
  return (
    <section className="hero">
      {/* خلفية: خطوط ملعب + كبسولات دوائية عائمة (زخرفة فقط) */}
      <svg className="hero__pitch" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="620" cy="200" r="120" />
          <circle cx="620" cy="200" r="8" fill="currentColor" />
          <path d="M620 -10V410M470 90H800M470 310H800M800 140H700V260H800" />
        </g>
      </svg>
      <span className="hero__caps hero__caps--a"><Icon name="pill" size={44} strokeWidth={1.4} /></span>
      <span className="hero__caps hero__caps--b"><Icon name="pill" size={30} strokeWidth={1.4} /></span>
      <span className="hero__stripe" aria-hidden="true" />

      <div className="hero__text">
        <span className="tag-skew"><span><Icon name="pulse" size={15} /> بيانات حية من الصيدليات</span></span>
        <h1 className="hero__title">
          دواؤك <em>أقرب</em> مما تتخيل
        </h1>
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
            <strong className="num"><CountUp value={s.value} /></strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
