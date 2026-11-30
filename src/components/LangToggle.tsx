import { useLang } from '../lib/lang';
import './LangToggle.css';

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="lang-pill" role="group" aria-label="Language switch">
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
