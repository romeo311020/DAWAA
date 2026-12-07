import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { CenterState } from '../../shared/components/CenterState';

export default function ForbiddenPage() {
  return (
    <CenterState title={ar.guard.forbiddenTitle}>
      <p className="muted">{ar.guard.forbiddenBody}</p>
      <Link to="/" className="btn btn--primary">{ar.guard.back}</Link>
    </CenterState>
  );
}
