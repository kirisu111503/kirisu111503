import React from 'react';
import { Database, Monitor, ScanText, Server, Wrench } from 'lucide-react';

const skills = [
  [Server, 'Backend', 'TypeScript, Node.js, NestJS, Express, FastAPI, REST APIs, JWT'],
  [Database, 'Databases', 'PostgreSQL, Prisma, SQL, schema design, data validation'],
  [Monitor, 'Frontend', 'JavaScript, React, Vue, Nuxt, Tailwind CSS, Vite'],
  [ScanText, 'OCR and AI', 'Python, Tesseract OCR, OpenCV, PyTorch, YOLO, OpenAI API'],
  [Wrench, 'Developer tools', 'Git, GitHub, Postman, Docker, Linux'],
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="mb-6">Skills</h2>
      <dl className="divide-y divide-zinc-300 overflow-hidden rounded-2xl border border-zinc-300 bg-white dark:divide-zinc-700 dark:border-zinc-600 dark:bg-zinc-900 dark:shadow-black/40 shadow-[0_2px_4px_rgb(24_24_27/0.06),0_10px_24px_rgb(24_24_27/0.06)]">
        {skills.map(([Icon, area, tools]) => (
          <div key={area} className="grid sm:grid-cols-[minmax(13rem,25%)_1fr]">
            <dt className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800 px-5 py-3 font-semibold sm:border-r sm:border-zinc-200 dark:sm:border-zinc-700 sm:py-5 lg:px-7">
              <Icon aria-hidden="true" size={19} className="shrink-0 text-[#d9431d] dark:text-[#ff8665]" />
              {area}
            </dt>
            <dd className="copy px-5 py-4 sm:py-5 lg:px-7">{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
