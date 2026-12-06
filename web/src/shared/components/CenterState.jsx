import './CenterState.css';

/** حالة في منتصف الصفحة: فارغ / خطأ / غير موجود / تحميل. */
export function CenterState({ title, children }) {
  return (
    <div className="center-state page-enter">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}
