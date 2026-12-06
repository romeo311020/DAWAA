import { ar } from '../../core/i18n/ar';
import { Brand } from './Brand';
import './SiteFooter.css';

/** الفوتر الموحّد: حقوق التصميم والتطوير والإدارة. يظهر أسفل كل الصفحات. */
export function SiteFooter() {
  return (
    <footer className="site-footer on-bar">
      <div className="site-footer__inner container">
        <Brand title={ar.appName} />
        <div className="site-footer__credits">
          <p className="site-footer__design">{ar.credits.design}</p>
          <p className="site-footer__mgmt">{ar.credits.management}</p>
        </div>
      </div>
    </footer>
  );
}
