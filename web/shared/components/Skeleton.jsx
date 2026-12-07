import './Skeleton.css';

export function Skeleton({ style, className = '' }) {
  return <div className={`skeleton ${className}`} style={style} aria-hidden="true" />;
}
