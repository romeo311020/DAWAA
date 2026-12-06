import './Card.css';

export function Card({ className = '', ...props }) {
  return <div className={`card ${className}`} {...props} />;
}
