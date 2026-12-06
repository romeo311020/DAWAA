import './Badge.css';

/** شارة حالة. tone: neutral | success | warning | danger */
export function Badge({ tone = 'neutral', children }) {
  return <span className={`badge ${tone !== 'neutral' ? `badge--${tone}` : ''}`}>{children}</span>;
}
