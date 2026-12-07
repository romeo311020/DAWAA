import { ar } from '../../core/i18n/ar';
import { CenterState } from '../../shared/components/CenterState';

/** تظهر إذا لم يتم ضبط متغيرات Firebase (ملف web/.env.local محليًا، أو Variables في GitHub Actions). */
export default function NotConfiguredPage() {
  return (
    <CenterState title={ar.guard.notConfiguredTitle}>
      <p className="muted" style={{ maxWidth: 460 }}>
        انسخ <code dir="ltr">web/.env.example</code> إلى <code dir="ltr">web/.env.local</code> واملأ إعدادات مشروع Firebase.
        وعلى GitHub أضف القيم نفسها إلى Actions Variables ثم أعد التشغيل أو النشر.
      </p>
    </CenterState>
  );
}
