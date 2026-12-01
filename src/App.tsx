import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { ReactLenis } from 'lenis/react';
import { Opening } from './sections/Opening';
import { Groom } from './sections/Groom';
import { Bride } from './sections/Bride';
import { Story } from './sections/Story';
import { Families } from './sections/Families';
import { Events } from './sections/Events';
import { Letter } from './sections/Letter';
import { Schedule } from './sections/Schedule';
import { Footer } from './sections/Footer';
import { FootprintsProgress } from './components/FootprintsProgress';
import { Petals } from './components/Petals';
import { Prajapati } from './components/Prajapati';
import { PaintDefs } from './components/Scene';
import { MusicPlayer } from './components/MusicPlayer';
import { LangToggle } from './components/LangToggle';
import { AutoScroll } from './components/AutoScroll';
import { LangGate } from './components/LangGate';
import { useIsDesktop } from './components/Img';
import { LangProvider } from './lib/lang';
import { warmUp } from './lib/phoneArt';
import { settleSections } from './lib/settle';

/** Smooth wheel on a computer; a phone scrolls natively, with nothing in the way. */
function Scroller({ smooth, children }: { smooth: boolean; children: ReactNode }) {
  if (!smooth) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}

export function App() {
  const desktop = useIsDesktop();
  // the guest picks a language first; then the cover plays and the card starts moving
  const [started, setStarted] = useState(false);
  const begin = () => {
    setStarted(true);
    window.dispatchEvent(new CustomEvent('gaatchhora:start'));
  };
  useEffect(warmUp, []);
  useEffect(settleSections, []);
  return (
    <LangProvider>
      <Scroller smooth={desktop}>
        <MotionConfig reducedMotion="user">
          <PaintDefs />
          <LangGate open={!started} onPick={begin} />
          <LangToggle />
          <MusicPlayer />
          <AutoScroll />
          {desktop && <FootprintsProgress />}
          <Petals />
          <Prajapati />
          <div className="paper-grain" aria-hidden="true" />
          <main>
            {/* remounted on the pick so its drop-in animation plays in front of the guest */}
            <Opening key={started ? 'go' : 'wait'} />
            <Groom />
            <Bride />
            <Story />
            <Families />
            <Events />
            <Letter />
            <Schedule />
          </main>
          <Footer />
        </MotionConfig>
      </Scroller>
    </LangProvider>
  );
}

export default App;
