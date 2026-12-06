import { categories } from '../../../core/demo/demoData';
import { Icon } from '../../../shared/icons/Icon';
import './CategoryStrip.css';

/** شريط تصنيفات أفقي قابل للتمرير. active = id أو '' للكل. */
export function CategoryStrip({ active, onSelect }) {
  return (
    <div className="cats" role="tablist" aria-label="التصنيفات">
      <button role="tab" aria-selected={!active} className={`cat ${!active ? 'is-on' : ''}`} onClick={() => onSelect('')}>
        <Icon name="grid" size={18} /> الكل
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          role="tab"
          aria-selected={active === c.id}
          className={`cat ${active === c.id ? 'is-on' : ''}`}
          onClick={() => onSelect(c.id)}
        >
          <Icon name={c.icon} size={18} /> {c.name}
        </button>
      ))}
    </div>
  );
}
