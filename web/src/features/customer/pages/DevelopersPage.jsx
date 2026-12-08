import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ar } from '../../../core/i18n/ar';
import { Icon } from '../../../shared/icons/Icon';
import './DevelopersPage.css';

const credits = ar.credits;

/** صفحة التعريف بفريق التطوير ووسائل التواصل المباشر. */
export default function DevelopersPage() {
  const pageRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(page);
    return () => observer.disconnect();
  }, []);

  async function copyNumber(number) {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      window.setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('');
    }
  }

  return (
    <section ref={pageRef} className={`developers-page${visible ? ' developers-page--visible' : ''}`}>
      <Link className="developers-page__back" to="/account">
        <Icon name="chevron-right" size={18} />
        <span>{credits.backToAccount}</span>
      </Link>
      <header className="developers-page__intro">
        <h1 className="developers-page__title">
          <span dir="rtl">{credits.sectionTitleAr}</span>
          <span aria-hidden="true">|</span>
          <span dir="ltr">{credits.sectionTitleEn}</span>
        </h1>
        <div className="developers-page__credits">
          <a href={credits.profileUrl} target="_blank" rel="noopener noreferrer">{credits.dev_ar}</a>
          <a href={credits.profileUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{credits.dev_en}</a>
          <a className="developers-page__platform" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">
            {credits.platform}
          </a>
        </div>
        <a className="developers-page__portfolio" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">
          <span>{credits.portfolio}</span>
          <Icon name="chevron-left" size={18} />
        </a>
      </header>

      <section className="developers-page__contact" aria-labelledby="developers-contact-title">
        <h2 id="developers-contact-title">{credits.contactTitle}</h2>
        <div className="developers-page__people">
          <article className="developers-page__person">
            <a className="developers-page__person-name" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">
              {credits.romanyName}
            </a>
            <div className="developers-page__phone-list">
              {credits.phones.map(({ display, whatsapp }) => (
                <div className="developers-page__phone" key={display}>
                  <a className="developers-page__whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <Icon name="whatsapp" size={20} />
                    <span>{credits.whatsapp}</span>
                    <span className="developers-page__number" dir="ltr">{display}</span>
                  </a>
                  <button className="developers-page__copy" type="button" title={credits.copyNumber}
                    aria-label={`${credits.copyNumber}: ${display}`} onClick={() => copyNumber(display)}>
                    <Icon name={copied === display ? 'check' : 'copy'} size={18} />
                  </button>
                  {copied === display && <span className="developers-page__copied" role="status">{credits.copied}</span>}
                </div>
              ))}
            </div>
          </article>

          <article className="developers-page__person">
            <a className="developers-page__person-name" href={credits.profileUrl} target="_blank" rel="noopener noreferrer">
              {credits.gargesName}
            </a>
            <a className="developers-page__whatsapp developers-page__username" href="https://wa.me/201039721545"
              target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
              <span dir="ltr">{credits.gargesUsername}</span>
            </a>
          </article>
        </div>
      </section>

      <footer className="developers-page__legal">
        <span dir="ltr">{credits.copyright}</span>
        <span dir="ltr">{credits.care}</span>
      </footer>
    </section>
  );
}