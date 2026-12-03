import React, { useEffect } from 'react';
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './app.css'; // Make sure to import the CSS file

function App() {
  useEffect(() => {
    let frame = 0;
    const updateScrollEffects = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        document.documentElement.style.setProperty('--scroll-progress', `${progress * 100}%`);
        document.documentElement.style.setProperty('--scroll-light-y', `${Math.round(progress * 100)}%`);
        frame = 0;
      });
    };
    updateScrollEffects();
    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    window.addEventListener('resize', updateScrollEffects);
    return () => {
      window.removeEventListener('scroll', updateScrollEffects);
      window.removeEventListener('resize', updateScrollEffects);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="scroll-light" aria-hidden="true" />
      <div className="ambient-pattern" aria-hidden="true" />
      <Navbar className="transparent-bg" />
      <About className="transparent-bg" />
      <Skills className="transparent-bg " />
      <Projects className="transparent-bg" />
      <Contact className="transparent-bg" />
      <Footer className="transparent-bg" />
    </div>
  );
}

export default App;
