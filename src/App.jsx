import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Academics from './components/Academics';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add('section-enter');
      }
    });

    // Keep the initial viewport and restored scroll positions visible immediately.
    document.querySelectorAll('main > .section').forEach(section => {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div id="hero">
      <Navbar />
      <main className="section-shell">
        <Hero />
        <Projects />
        <Skills />
        <Timeline />
        <Academics />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
