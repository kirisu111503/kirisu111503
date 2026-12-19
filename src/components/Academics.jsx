import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Academics() {
  return (
    <section id="academics" className="section section-grid">
      <h2>Academics</h2>
      <article className="timeline-entry">
        <span className="timeline-marker"><GraduationCap size={20} aria-hidden="true" /></span>
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
          <h3>BS in Computer Science</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">Graduated June 18, 2026</p>
        </div>
        <p className="mt-1 text-[0.9375rem] font-medium">Caraga State University, Main Campus</p>
        <p className="copy mt-2">College of Computing and Information Sciences</p>
      </article>
    </section>
  );
}
