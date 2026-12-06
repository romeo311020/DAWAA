import { ar } from '../../core/i18n/ar';
import { CenterState } from '../../shared/components/CenterState';

/** تظهر إذا لم يتم ضبط متغيرات Firebase في web/.env.local */
export default function NotConfiguredPage() {
  return (
    <CenterState title={ar.guard.notConfiguredTitle}>
      <p className="muted" style={{ maxWidth: 460 }}>{ar.guard.notConfiguredBody}</p>
    </CenterState>
  );
}
