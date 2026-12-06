import { Card } from '../../shared/components/Card';
import './AuthShell.css';

/** إطار موحّد لصفحات المصادقة: عنوان + وصف + محتوى. */
export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="auth page-enter">
      <Card className="auth__card">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        {children}
      </Card>
    </div>
  );
}
