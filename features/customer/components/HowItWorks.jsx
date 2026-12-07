import { Icon } from '../../../shared/icons/Icon';
import './HowItWorks.css';

const STEPS = [
  { icon: 'search', title: 'ابحث', text: 'اكتب اسم الدواء أو مادته الفعالة وشاهد التوفر فورًا.' },
  { icon: 'chart', title: 'قارن', text: 'قارن الأسعار بين الصيدليات واختر الأنسب لك.' },
  { icon: 'pin', title: 'اطلب', text: 'أضف للسلة وأرسل الطلب لأقرب صيدلية.' },
];

/** ثلاث خطوات توضح فكرة المنصة. */
export function HowItWorks() {
  return (
    <>
      <div className="section-title"><h2>كيف تعمل المنصة</h2></div>
      <ol className="how">
        {STEPS.map((s, i) => (
          <li key={s.title} className="how__step">
            <span className="how__no num">{(i + 1).toLocaleString('ar-EG')}</span>
            <Icon name={s.icon} size={26} />
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
