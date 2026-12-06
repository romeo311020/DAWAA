import './Notice.css';

/** تنبيه ثابت (مثل التنبيه الطبي). */
export function Notice({ children, style }) {
  return <p className="notice" style={style}>{children}</p>;
}
