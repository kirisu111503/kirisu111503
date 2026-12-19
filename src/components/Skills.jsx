import React from 'react';
import { Database, DatabaseZap, ListChecks, Monitor, Network, ScanText, Server, Waypoints, Wrench } from 'lucide-react';
import {
  siDocker, siExpress, siFastapi, siGit, siGithub, siJavascript, siJsonwebtokens,
  siLinux, siNestjs, siNodedotjs, siNuxt, siOpenai, siOpencv, siPostgresql, siPostman,
  siPrisma, siPython, siPytorch, siReact, siTailwindcss, siTypescript, siVite, siVuedotjs, siYolo,
} from 'simple-icons';
import StackCarousel from './StackCarousel';

const skills = [
  [Server, 'Backend', [
    ['TypeScript', siTypescript], ['Node.js', siNodedotjs], ['NestJS', siNestjs],
    ['Express', siExpress], ['FastAPI', siFastapi], ['REST APIs', Waypoints], ['JWT', siJsonwebtokens],
  ]],
  [Database, 'Databases', [
    ['PostgreSQL', siPostgresql], ['Prisma', siPrisma], ['SQL', DatabaseZap],
    ['schema design', Network], ['data validation', ListChecks],
  ]],
  [Monitor, 'Frontend', [
    ['JavaScript', siJavascript], ['React', siReact], ['Vue', siVuedotjs],
    ['Nuxt', siNuxt], ['Tailwind CSS', siTailwindcss], ['Vite', siVite],
  ]],
  [ScanText, 'OCR and AI', [
    ['Python', siPython], ['Tesseract OCR', ScanText], ['OpenCV', siOpencv],
    ['PyTorch', siPytorch], ['YOLO', siYolo], ['OpenAI API', siOpenai],
  ]],
  [Wrench, 'Developer tools', [
    ['Git', siGit], ['GitHub', siGithub], ['Postman', siPostman], ['Docker', siDocker], ['Linux', siLinux],
  ]],
];

const stack = skills.flatMap(([, , tools]) => tools);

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
            <dd className="copy px-5 py-4 sm:py-5 lg:px-7">{tools.map(([name]) => name).join(', ')}</dd>
          </div>
        ))}
      </dl>
      <StackCarousel tools={stack} />
    </section>
  );
}
