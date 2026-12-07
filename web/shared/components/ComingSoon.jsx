import { ar } from '../../core/i18n/ar';
import { CenterState } from './CenterState';

/** عنصر مؤقت للصفحات التي لم تُبنَ بعد. يُحذف تدريجيًا مع تقدم المراحل. */
export function ComingSoon({ title, phase }) {
  return (
    <CenterState title={title} icon="clock">
      <p className="muted">{ar.soon(phase)}</p>
    </CenterState>
  );
}
