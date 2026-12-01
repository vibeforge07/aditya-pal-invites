import { useEffect, useState } from 'react';
import { useLang } from '../lib/lang';
import './LangToggle.css';

/** Slides away while the guest scrolls down (so it never sits on a title), back on scroll up. */
function useTucked(): boolean {
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 0.5) setTucked(false);
      else if (y > last + 6) setTucked(true);
      else if (y < last - 6) setTucked(false);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return tucked;
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  const tucked = useTucked();

  return (
    <div className={`lang-pill ${tucked ? 'is-tucked' : ''}`} role="group" aria-label="Language switch">
      <button
        type="button"
        className={`lang-opt ${lang === 'bn' ? 'is-on' : ''}`}
        aria-pressed={lang === 'bn'}
        onClick={() => setLang('bn')}
      >
        বাংলা
      </button>
      <span className="lang-sep" aria-hidden="true" />
      <button
        type="button"
        className={`lang-opt ${lang === 'en' ? 'is-on' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  );
}

export default LangToggle;
