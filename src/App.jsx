import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Bubbles from './components/Bubbles';
import BubblePanel from './components/BubblePanel';
import Footer from './components/Footer';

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

  function navigate(id) {
    if (id) setLastOpen(id);
    setOpen(id);
  }

  // Pages are stacked in one scrolling document. Scrolling naturally carries
  // the viewer from Home to Explore with a shared background.
  function goPage(next, panelId = null) {
    document
      .querySelector(`[data-page="${next}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (panelId) navigate(panelId);
    else setOpen(null);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav onPage={goPage} />

      <main id="main">
        <PageGlow />

        <div className="page-one" data-page="home">
          <Hero onPage={goPage} />
        </div>

        <div className="page-one page-one--explore" data-page="explore">
          <Bubbles onOpen={navigate} onPage={goPage} active={open} />
        </div>
      </main>

      <BubblePanel id={open} lastId={lastOpen} onClose={() => setOpen(null)} />
      <Footer />
    </>
  );
}
