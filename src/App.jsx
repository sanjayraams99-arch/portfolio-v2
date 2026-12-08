import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Bubbles from './components/Bubbles';
import BubblePanel from './components/BubblePanel';
import Footer from './components/Footer';

export default function App() {
  const [open, setOpen] = useState(null);
  // Keep the last opened panel so its content can animate out on close.
  const [lastOpen, setLastOpen] = useState(null);

  function navigate(id) {
    if (id) setLastOpen(id);
    setOpen(id);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav onNavigate={navigate} active={open} />

      <main id="main">
        <Hero onNavigate={navigate} />
        <Bubbles onOpen={navigate} active={open} />
      </main>

      <BubblePanel
        id={open}
        lastId={lastOpen}
        onClose={() => setOpen(null)}
      />
      <Footer />
    </>
  );
}
