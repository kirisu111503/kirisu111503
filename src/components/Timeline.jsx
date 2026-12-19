import React from 'react';
import { ChevronDown } from 'lucide-react';

const roles = [
  {
    title: 'Junior Software Developer',
    organization: 'University department · NDA protected',
    dates: 'Jul 2026 – Present',
    description: 'I build backend services and databases for a university department. My work includes tools that extract information from documents for staff to review.',
    details: [
      'Design APIs in TypeScript and NestJS, with PostgreSQL and Prisma for relational data.',
      'Use OCR and language models to turn uploaded documents into structured records.',
      'Handle authentication, file validation, and real-time updates.',
    ],
  },
  {
    title: 'Extension Services Intern',
    organization: 'Caraga State University · CCIS Extension Services',
    dates: 'Feb – Apr 2026',
    description: 'I helped organize extension program records, prepare documentation, and coordinate technical work.',
    details: [
      'Assisted with backend features and relational data modeling for an extension services system.',
      'Prepared program materials and organized files for the team.',
    ],
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section section-grid">
      <h2>Experience</h2>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {roles.map(role => (
          <article key={role.title} className="py-8 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
              <h3>{role.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{role.dates}</p>
            </div>
            <p className="mt-1 text-[0.9375rem] font-medium">{role.organization}</p>
            <p className="copy mt-3">{role.description}</p>
            <details className="group mt-2">
              <summary className="text-link w-fit cursor-pointer">
                Role details <ChevronDown size={16} className="group-open:rotate-180" />
              </summary>
              <ul className="detail-list mt-2">{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </details>
          </article>
        ))}
        <article className="pt-8">
          <p className="mb-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">Education</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
            <h3>BS in Computer Science</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">Graduated June 18, 2026</p>
          </div>
          <p className="copy mt-2">Caraga State University, Main Campus<br />College of Computing and Information Sciences</p>
        </article>
      </div>
    </section>
  );
}
