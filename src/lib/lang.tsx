import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { invite } from '../content/invite';

export type Lang = 'bn' | 'en';

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

function readInitialLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'en' || param === 'bn') return param;
  } catch {
    // Ignore malformed query string
  }
  return 'bn';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      const url = new URL(window.location.href);
      if (next === 'bn') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', next);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  };

  const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn');

  useEffect(() => {
    document.documentElement.lang = lang;
    const meta = invite.meta[lang];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang, toggleLang }}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
