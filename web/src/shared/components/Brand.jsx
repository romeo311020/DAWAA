import { Link } from 'react-router-dom';
import './Brand.css';

/** الشعار + الاسم. إذا مُرّر to يصبح رابطًا. */
export function Brand({ title, to }) {
  const inner = (
    <>
      <img className="brand__logo" src={`${import.meta.env.BASE_URL}icons/icon.svg`} alt="" />
      <span>{title}</span>
    </>
  );
  return to ? <Link to={to} className="brand">{inner}</Link> : <div className="brand">{inner}</div>;
}
