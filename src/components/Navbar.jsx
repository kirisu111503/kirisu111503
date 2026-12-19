import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

const links = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['timeline', 'Experience'],
];

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
    } catch {
      // Keep the selection for this visit when storage is unavailable.
    }
  }

  return (
    <button type="button" className="icon-btn" aria-label={label} title={label} onClick={toggleTheme}>
      {dark ? <Sun size={20} /> : <Moon size={19} />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const toggle = useRef(null);

  useEffect(() => {
    const sections = [...links.map(([id]) => id), 'contact'].map(id => document.getElementById(id));
    const trackSection = () => {
      const current = sections.filter(section => section.getBoundingClientRect().top <= 115).pop();
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(atEnd ? 'contact' : current?.id || 'about');
    };
    trackSection();
    window.addEventListener('scroll', trackSection);
    return () => window.removeEventListener('scroll', trackSection);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-[#111113]/95"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="section-shell flex h-[72px] items-center gap-3 md:gap-10">
        <a href="#hero" aria-label="Christian A. Isiderio home" onClick={() => setOpen(false)}
          className="mr-auto text-[1.75rem] font-extrabold tracking-[-0.075em]">
          CI<span className="text-[#fa5329]">.</span>
        </a>
        <button type="button" ref={toggle} className="icon-btn order-last -mr-2 md:hidden" onClick={() => setOpen(!open)}
          aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Primary navigation"
          className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-full border-b border-zinc-200 bg-white px-5 py-3 shadow-sm dark:border-zinc-800 dark:max-md:bg-[#111113] md:static md:flex md:gap-9 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              aria-current={active === id ? 'location' : undefined}
              className="py-3 text-[0.9375rem] font-medium text-zinc-600 transition-colors hover:text-zinc-900 aria-[current]:text-zinc-900 aria-[current]:underline aria-[current]:decoration-[#fa5329] aria-[current]:decoration-2 aria-[current]:underline-offset-8 dark:text-zinc-300 dark:hover:text-white dark:aria-[current]:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-5">
          <ThemeToggle />
          <a href="#contact" onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium hover:border-zinc-900 dark:border-zinc-600 dark:hover:border-zinc-200">
            Contact <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
