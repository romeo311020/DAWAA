import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { CenterState } from '../../shared/components/CenterState';

export default function NotFoundPage() {
  return (
    <CenterState title="الصفحة غير موجودة">
      <Link to="/" className="btn btn--primary">{ar.guard.back}</Link>
    </CenterState>
  );
}
