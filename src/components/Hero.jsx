import React from 'react';
import { ArrowDown, Github, Mail } from 'lucide-react';
import ProfilePhoto from './ProfilePhoto';

export default function Hero() {
  return (
    <section id="about" className="flex flex-col-reverse items-start justify-between gap-8 py-11 sm:py-16 md:flex-row md:items-center lg:py-20">
      <div>
        <p className="flex items-center gap-3 text-sm font-semibold tracking-[-0.01em] sm:text-base">
          <span className="h-0.5 w-7 bg-[#fa5329]" />
          Junior Software Developer
        </p>
        <h1 className="mt-4 text-[clamp(1.875rem,9.8vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.052em] md:text-[clamp(2.5rem,5.25vw,4.25rem)]">
          Christian A. Isiderio<span className="text-[#fa5329]">.</span>
        </h1>
        <p className="mt-5 max-w-[32rem] text-[1.0625rem] leading-[1.65] tracking-[-0.015em] text-zinc-600 dark:text-zinc-300 lg:text-xl lg:leading-8">
          I’m based in the Philippines. I build web applications, design databases, and automate document workflows.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 max-[375px]:gap-x-3 sm:gap-x-7">
          <a href="#projects" className="btn-primary max-[375px]:px-3">View projects <ArrowDown size={17} /></a>
          <a href="https://github.com/kirisu111503" target="_blank" rel="noreferrer" className="text-link">
            <Github size={18} className="max-[350px]:hidden" /> GitHub
          </a>
          <a href="mailto:christian.isiderio101@gmail.com" className="text-link">
            <Mail size={18} className="max-[350px]:hidden" /> Email
          </a>
        </div>
      </div>

      <div className="relative ml-2 w-28 shrink-0 sm:w-36 md:ml-0 md:mr-[3%] md:w-[30%]">
        <ProfilePhoto />
        <svg viewBox="0 0 100 100" aria-hidden="true" className="pointer-events-none absolute -bottom-[5%] -left-[12%] w-[28%] rotate-12 text-[#fa5329]">
          <path d="M50 0v100M0 50h100M15 15l70 70m0-70L15 85" stroke="currentColor" strokeWidth="13" />
        </svg>
      </div>
    </section>
  );
}
