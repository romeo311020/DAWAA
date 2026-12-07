import { Link } from 'react-router-dom';
import { ar } from '../../core/i18n/ar';
import { Brand } from './Brand';
import { Icon } from '../icons/Icon';
import './SiteFooter.css';

const credits = ar.credits;

/** الفوتر الموحّد للاعتمادات ورابط صفحة المطورين والتواصل. */
export function SiteFooter() {
  return (
    <footer className="site-footer on-bar">
      <div className="site-footer__inner container">
        <div className="site-footer__top">
          <Brand title={ar.appName} />
          <Link className="site-footer__contact-link" to="/developers">
            <Icon name="users" size={19} />
            <span>{credits.pageLink}</span>
            <Icon name="chevron-left" size={17} />
          </Link>
        </div>
        <div className="site-footer__credits">
          <a className="site-footer__dev-ar" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">{credits.dev_ar}</a>
          <a className="site-footer__dev-en" href={credits.profileUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{credits.dev_en}</a>
          <a className="site-footer__platform" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">{credits.platform}</a>
        </div>
      </div>
    </footer>
  );
}
