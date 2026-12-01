import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { invite } from '../content/invite';
import { useLang, type Lang } from '../lib/lang';
import { EASE } from './Reveal';
import './LangGate.css';

const SCROLL_KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'];

/**
 * The very first screen: the guest picks বাংলা or English. Nothing scrolls
 * until they do. The pick is also the tap that lets the music start, and it
 * sets the card playing (cover animation, then the auto-scroll).
 */
export function LangGate({ open, onPick }: { open: boolean; onPick: () => void }) {
  const { lang, setLang } = useLang();
  const lenis = useLenis();

  // lock the page while the gate is up
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.classList.remove('is-locked');
      lenis?.start();
      return;
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    root.classList.add('is-locked');
    lenis?.stop();
    const block = (e: Event) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.includes(e.key) && !(e.target as Element | null)?.closest?.('button')) e.preventDefault();
    };
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    window.addEventListener('keydown', keys);
    return () => {
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      window.removeEventListener('keydown', keys);
    };
  }, [open, lenis]);

  const pick = (next: Lang) => {
    setLang(next);
    // still inside the tap, so the browser lets the music play
    window.dispatchEvent(new CustomEvent('gaatchhora:play-music'));
    onPick();
  };

  const bn = invite.bn.opening;
  const en = invite.en.opening;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lg"
          role="dialog"
          aria-modal="true"
          aria-label="Choose language / ভাষা বেছে নিন"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <motion.div
            className="lg-ring"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.16, scale: 1, rotate: 360 }}
            transition={{
              opacity: { duration: 1.2, ease: EASE },
              scale: { duration: 1.4, ease: EASE },
              rotate: { duration: 140, ease: 'linear', repeat: Infinity },
            }}
          />
          <div className="lg-inner">
            <motion.p
              className="lg-blessing"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              {bn.blessing}
            </motion.p>
            <motion.h1
              className="lg-names"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
            >
              <span>{bn.names}</span>
              <span className="lg-names-en">{en.names}</span>
            </motion.h1>
            <motion.p
              className="lg-ask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
            >
              <span>ভাষা বেছে নিন</span>
              <span className="lg-dot" aria-hidden="true">·</span>
              <span className="lg-ask-en">Choose your language</span>
            </motion.p>
            <motion.div
              className="lg-btns"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1 }}
            >
              <button
                type="button"
                className={`lg-btn lg-btn-bn ${lang === 'bn' ? 'is-last' : ''}`}
                onClick={() => pick('bn')}
              >
                বাংলা
              </button>
              <button
                type="button"
                className={`lg-btn lg-btn-en ${lang === 'en' ? 'is-last' : ''}`}
                onClick={() => pick('en')}
              >
                English
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LangGate;
