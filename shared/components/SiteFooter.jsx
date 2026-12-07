import { ar } from '../../core/i18n/ar';
import { Brand } from './Brand';
import './SiteFooter.css';

const { design, platform, management, profileUrl } = ar.credits;

/** الفوتر الموحّد: الاسم وسطر المنصة يفتحان صفحة المطوّر في تبويب جديد. */
export function SiteFooter() {
  return (
    <footer className="site-footer on-bar">
      <div className="site-footer__inner container">
        <Brand title={ar.appName} />
        <div className="site-footer__credits">
          <a className="site-footer__design" href={profileUrl} target="_blank" rel="noopener noreferrer">{design}</a>
          <a className="site-footer__platform" href={profileUrl} target="_blank" rel="noopener noreferrer">{platform}</a>
          <p className="site-footer__mgmt">{management}</p>
        </div>
      </div>
    </footer>
  );
}
