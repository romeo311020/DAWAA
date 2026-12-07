import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { Brand } from './Brand';
import { Icon } from '../icons/Icon';
import './SiteFooter.css';

const credits = ar.credits;

/** الفوتر الموحّد: الشعار، رابط المطورين، واعتمادات التطوير (كلها تفتح صفحة المطور). */
export function SiteFooter() {
  const link = { href: credits.profileUrl, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <footer className="site-footer on-bar">
      <span className="site-footer__stripe" aria-hidden="true" />
      <div className="site-footer__inner container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Brand title={ar.appName} />
            <p>{ar.tagline}</p>
          </div>
          <Link className="site-footer__contact-link" to="/developers">
            <Icon name="users" size={19} />
            <span>{credits.pageLink}</span>
            <Icon name="chevron-left" size={17} />
          </Link>
        </div>
        <div className="site-footer__credits">
          <a className="site-footer__dev-ar" {...link}>{credits.dev_ar}</a>
          <span className="site-footer__dot" aria-hidden="true" />
          <a className="site-footer__dev-en" dir="ltr" {...link}>{credits.dev_en}</a>
          <span className="site-footer__dot" aria-hidden="true" />
          <a className="site-footer__platform" {...link}>{credits.platform}</a>
        </div>
      </div>
    </footer>
  );
}
