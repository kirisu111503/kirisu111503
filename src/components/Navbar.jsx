import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

const links = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['timeline', 'Experience'],
  ['academics', 'Academics'],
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
      // On tall screens, multiple links can land at the same scroll limit.
      if (atEnd) {
        const target = sections.find(section => `#${section.id}` === window.location.hash);
        setActive(target?.getBoundingClientRect().top >= 72 ? target.id : 'contact');
      } else {
        setActive(current?.id || 'about');
      }
    };
    trackSection();
    const events = ['scroll', 'hashchange', 'resize'];
    events.forEach(event => window.addEventListener(event, trackSection));
    return () => events.forEach(event => window.removeEventListener(event, trackSection));
  }, []);

  return (
    <header className="nav-glass sticky top-0 z-50"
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
      <div className="section-shell flex h-[72px] items-center gap-3 md:gap-6 lg:gap-10">
        <a href="#hero" aria-label="Christian A. Isiderio home" onClick={() => setOpen(false)}
          className="mr-auto text-[1.75rem] font-extrabold tracking-[-0.075em]">
          CI<span className="text-[#fa5329]">.</span>
        </a>
        <button type="button" ref={toggle} className="icon-btn order-last -mr-2 md:hidden" onClick={() => setOpen(!open)}
          aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Primary navigation"
          className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-full px-5 py-3 md:static md:flex md:gap-5 md:p-0 md:before:hidden lg:gap-9`}>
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
