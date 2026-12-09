import { useEffect, useRef, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Bubbles from './components/Bubbles';
import BubblePanel from './components/BubblePanel';
import Footer from './components/Footer';
import { smoothScrollTo } from './scroll';

function PageGlow() {
  return (
    <>
      <div className="planet-bg" aria-hidden="true" />
      <div className="planet-grid" aria-hidden="true" />
      <div className="planet-halo" aria-hidden="true" />
    </>
  );
}

export default function App() {
  const [open, setOpen] = useState(null);
  // Keep the last opened panel so its content can animate out on close.
  const [lastOpen, setLastOpen] = useState(null);
  const [wipe, setWipe] = useState(false);
  const [homeVisible, setHomeVisible] = useState(true);
  const wipeTimer = useRef(null);

  useEffect(() => () => clearTimeout(wipeTimer.current), []);

  // The brand belongs to the first page only — hide it once Explore is in view.
  useEffect(() => {
    const update = () => setHomeVisible(window.scrollY < window.innerHeight * 0.5);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  function navigate(id) {
    if (id) setLastOpen(id);
    setOpen(id);
  }

  // Pages are stacked in one scrolling document. Scrolling naturally carries
  // the viewer from Home to Explore with a shared background.
  function goPage(next, panelId = null) {
    const target = document.querySelector(`[data-page="${next}"]`);
    if (target) smoothScrollTo(target);
    setWipe(true);
    clearTimeout(wipeTimer.current);
    wipeTimer.current = setTimeout(() => setWipe(false), 900);
    if (panelId) navigate(panelId);
    else setOpen(null);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="page-wipe" data-active={wipe} aria-hidden="true" />

      <Nav onPage={goPage} homeVisible={homeVisible} />

      <main id="main">
        <PageGlow />

        <div className="page-one" data-page="home">
          <Hero onPage={goPage} />
        </div>

        <div className="page-one page-one--explore" data-page="explore">
          <Bubbles onOpen={navigate} active={open} />
        </div>
      </main>

      <BubblePanel id={open} lastId={lastOpen} onClose={() => setOpen(null)} />
      <Footer />
    </>
  );
}
