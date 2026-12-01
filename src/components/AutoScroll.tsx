import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { useLang } from '../lib/lang';
import './AutoScroll.css';

/** Screen heights per second. The whole card plays in about two minutes. */
const SPEED = 0.2;
/** Sections with words to read go slower. */
const SLOW: Record<string, number> = { letter: 0.45, schedule: 0.55, families: 0.75 };
/** The cover's own drop-in animation finishes first. */
const START_DELAY = 3200;
/** After the guest scrolls or taps by hand, carry on once they have been still this long. */
const RESUME_AFTER = 5000;

const LABELS = {
  bn: { pause: 'নিজে থেকে চলা থামান', play: 'নিজে থেকে চলুক' },
  en: { pause: 'Pause auto-scroll', play: 'Play auto-scroll' },
};

/**
 * Opens the link and the card plays by itself: a slow, steady scroll through
 * every scene, so each scroll-driven animation runs on its own. Any touch,
 * wheel or key hands control to the guest; after a few still seconds it
 * picks up again from wherever they are. The button turns it off for good.
 */
export function AutoScroll() {
  const lenis = useLenis();
  const { lang } = useLang();
  const [on, setOn] = useState(true); // the guest's choice
  const [running, setRunning] = useState(false);
  const onRef = useRef(on);
  onRef.current = on;
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(false);
      return;
    }
    const root = document.documentElement;
    let raf = 0;
    let last = 0;
    let y = 0;
    let active = false;
    let resumeTimer = 0;
    let ready = false;

    const sectionRate = (): number => {
      const mid = window.innerHeight * 0.5;
      for (const id of Object.keys(SLOW)) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top < mid && r.bottom > mid) return SLOW[id];
      }
      return 1;
    };

    const stop = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(raf);
      root.classList.remove('is-gliding');
      setRunning(false);
    };

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const max = root.scrollHeight - window.innerHeight;
      y = Math.min(max, y + SPEED * window.innerHeight * sectionRate() * dt);
      const l = lenisRef.current;
      if (l) l.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
      if (y >= max - 1) {
        stop();
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (active || !ready || !onRef.current) return;
      if (window.scrollY >= root.scrollHeight - window.innerHeight - 2) return;
      active = true;
      y = window.scrollY;
      last = performance.now();
      root.classList.add('is-gliding'); // phone section snapping off while it plays
      setRunning(true);
      raf = requestAnimationFrame(step);
    };

    // the guest takes over
    const handOver = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('.auto-btn')) return;
      if (e instanceof KeyboardEvent && !['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) return;
      stop();
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(start, RESUME_AFTER);
    };

    const opts = { passive: true } as const;
    window.addEventListener('wheel', handOver, opts);
    window.addEventListener('touchstart', handOver, opts);
    window.addEventListener('pointerdown', handOver, opts);
    window.addEventListener('keydown', handOver);
    const onToggle = (e: Event) => {
      window.clearTimeout(resumeTimer);
      if ((e as CustomEvent<boolean>).detail) start();
      else stop();
    };
    window.addEventListener('gaatchhora:auto', onToggle);
    // nothing moves until the guest has picked a language (LangGate)
    let first = 0;
    const onReady = () => {
      ready = true;
      window.clearTimeout(resumeTimer);
      window.clearTimeout(first);
      first = window.setTimeout(start, START_DELAY);
    };
    window.addEventListener('gaatchhora:start', onReady);

    return () => {
      stop();
      window.clearTimeout(first);
      window.removeEventListener('gaatchhora:start', onReady);
      window.clearTimeout(resumeTimer);
      window.removeEventListener('wheel', handOver);
      window.removeEventListener('touchstart', handOver);
      window.removeEventListener('pointerdown', handOver);
      window.removeEventListener('keydown', handOver);
      window.removeEventListener('gaatchhora:auto', onToggle);
    };
  }, []);

  const toggle = () => {
    const next = !running;
    setOn(next);
    onRef.current = next;
    window.dispatchEvent(new CustomEvent('gaatchhora:auto', { detail: next }));
  };

  const t = LABELS[lang];
  return (
    <button
      type="button"
      className={`auto-btn ${running ? 'is-running' : ''}`}
      onClick={toggle}
      aria-label={running ? t.pause : t.play}
      title={running ? t.pause : t.play}
    >
      {running ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
          <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l10.8-6.8a1 1 0 0 0 0-1.72L9.5 4.34A1 1 0 0 0 8 5.2z" />
        </svg>
      )}
      <span className="auto-label">{running ? t.pause : t.play}</span>
    </button>
  );
}

export default AutoScroll;
