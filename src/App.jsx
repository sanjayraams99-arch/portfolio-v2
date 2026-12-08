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
  const [page, setPage] = useState('home');
  const [open, setOpen] = useState(null);
  // Keep the last opened panel so its content can animate out on close.
  const [lastOpen, setLastOpen] = useState(null);

  function navigate(id) {
    if (id) setLastOpen(id);
    setOpen(id);
  }

  function goPage(next, panelId = null) {
    setPage(next);
    if (panelId) navigate(panelId);
    else setOpen(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav page={page} onPage={goPage} />

      <main id="main">
        <div
          className={`page-one${page === 'home' ? ' is-active' : ''}`}
          data-page="home"
          aria-hidden={page !== 'home'}
        >
          <PageGlow />
          <Hero onPage={goPage} />
        </div>

        <div
          className={`page-one page-one--explore${page === 'explore' ? ' is-active' : ''}`}
          data-page="explore"
          aria-hidden={page !== 'explore'}
        >
          <PageGlow />
          <Bubbles onOpen={navigate} onPage={goPage} active={open} />
        </div>
      </main>

      <BubblePanel id={open} lastId={lastOpen} onClose={() => setOpen(null)} />
      <Footer />
    </>
  );
}
