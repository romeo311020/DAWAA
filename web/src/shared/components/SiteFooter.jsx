import { ar } from '../../core/i18n/ar';
import { Brand } from './Brand';
import './SiteFooter.css';

const { dev_ar, dev_en, platform, profileUrl } = ar.credits;

/** الفوتر الموحّد: أسطر التطوير والمنصة تفتح صفحة المطوّر في تبويب جديد. */
export function SiteFooter() {
  const link = { href: profileUrl, target: '_blank', rel: 'noopener noreferrer' };
  return (
    <footer className="site-footer on-bar">
      <div className="site-footer__inner container">
        <Brand title={ar.appName} />
        <div className="site-footer__credits">
          <a className="site-footer__design" {...link}>{dev_ar}</a>
          <a className="site-footer__en" dir="ltr" {...link}>{dev_en}</a>
          <a className="site-footer__platform" {...link}>{platform}</a>
        </div>
      </div>
    </footer>
  );
}
