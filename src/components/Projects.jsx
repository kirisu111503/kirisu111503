import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import ImagePreview from './ImagePreview';

const projects = [
  {
    title: 'StoryLine',
    year: '2026',
    description: 'A writing app for drafting chapters and tracing characters and places across a story timeline.',
    stack: 'React 19, Vite, Tailwind CSS, Tiptap, dnd kit, Node.js, Express, PostgreSQL, Brevo',
    demo: 'https://story-timeline-ebook.vercel.app/',
    demoLabel: 'Visit live app',
    details: [
      'Built a drag-and-drop timeline. Each scene also appears on the timelines of tagged characters and places.',
      'Added a rich-text chapter editor with @mentions, focus mode, word counts, and local draft recovery.',
      'Added search, genre filters, email reminders for deadlines, and saved preferences for light, dark, or system themes.',
      'Implemented cookie-based sessions, email verification, and account deletion with password and email confirmation.',
    ],
    background: 'bg-[#e1ebe6] dark:bg-[#253430]',
    images: [
      ['/story_line_img/story_line_p1.png', 'Story timeline with linked characters, places, and a deadline reminder'],
      ['/story_line_img/story_line_p2.png', 'Mira Vale’s character profile and timeline in dark mode'],
      ['/story_line_img/story_line_p3.png', 'Chapter editor with text formatting, word count, and profile tags'],
      ['/story_line_img/story_line_p4.png', 'Story library with search, genre filters, and writing progress'],
    ],
  },
  {
    title: 'Ping: Connection Linked',
    year: '2026',
    description: 'A sci-fi mystery visual novel where players uncover clues through messages on a space station terminal.',
    stack: 'Python, Pygame, OpenCV, JSON, Win32 window controls',
    repository: 'https://github.com/kirisu111503/Ping-Connection-Linked',
    release: 'https://github.com/kirisu111503/Ping-Connection-Linked/releases/tag/v1.1',
    demo: 'https://christ111503.itch.io/ping-connection-linked-setup-v10',
    demoLabel: 'Play on itch.io',
    details: [
      'Built the terminal interface, game loop, and branching conversations in Python and Pygame.',
      'Combined sound and animated backgrounds using Pygame and OpenCV.',
      'Saved player choices, message logs, and story progress in JSON so players can pick up where they left off.',
    ],
    background: 'bg-[#e9e5f4] dark:bg-[#302a3e]',
    images: [
      ['/ping_connection_img/ping_connection_p2.png', 'Title screen with the game menu'],
      ['/ping_connection_img/ping_connection_p1.png', 'Station terminal startup sequence'],
      ['/ping_connection_img/ping_connection_p3.png', 'Terminal colors and music settings'],
      ['/ping_connection_img/ping_connection_p4.png', 'Station messaging interface and channel list'],
      ['/ping_connection_img/ping_connection_p5.png', 'Save slots with branch and message counts'],
      ['/ping_connection_img/ping_connection_p6.png', 'Load a saved game'],
    ],
  },
  {
    title: 'Cross Road',
    year: '2024–2026',
    description: 'A 3D browser game where players guide a slime across eight busy roads by dashing through gaps or flying over traffic.',
    stack: 'JavaScript, React, Three.js, Vite, Service Workers',
    repository: 'https://github.com/kirisu111503/cross_road',
    demo: 'https://crosstheroad.vercel.app/',
    demoLabel: 'Play Slime on Road',
    details: [
      'Directed and co-developed the game with a team of three.',
      'Built keyboard and touch controls for jumping, flying, and dashing as traffic speeds up.',
      'Added a day and night cycle, rain, and fog across city, countryside, and forest levels.',
      'Made offline play optional so players can download the game and reopen it without an internet connection.',
    ],
    background: 'bg-[#e1ebf6] dark:bg-[#232f43]',
    images: [
      ['/cross_road_img/city.jpg', 'A slime waiting at a city crosswalk as taxis pass'],
      ['/cross_road_img/countryside.jpg', 'Flying over trucks on a country road at sunset'],
      ['/cross_road_img/forest.jpg', 'Headlights illuminating a forest road at night'],
    ],
  },
];

function Project({ project }) {
  const [index, setIndex] = useState(0);
  const { title, images } = project;
  const [src, alt] = images[index];
  const step = delta => setIndex(previous => (previous + delta + images.length) % images.length);

  return (
    <article className="grid min-w-0 gap-4 md:last:odd:col-span-2 md:last:odd:grid-cols-2 md:last:odd:gap-7">
      <ImagePreview title={title} src={src} alt={alt} index={index} count={images.length} onStep={step}
        label={`Open ${title} screenshot`}
        className={`group relative flex aspect-[1.66] w-full items-center justify-center overflow-hidden rounded-2xl ${project.background}`}>
        <img src={src} alt={alt} className="w-[81%] rounded-md shadow-[0_8px_24px_#18181b24] ring-1 ring-black/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" />
        <span className="absolute right-3 top-3 rounded-full bg-white text-zinc-900 p-2.5 shadow-sm md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <Maximize2 size={16} />
        </span>
      </ImagePreview>

      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3>{title}</h3>
          <div className="-mr-2 flex items-center text-zinc-600 dark:text-zinc-300">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={`Previous ${title} screenshot`}><ChevronLeft size={18} /></button>
            <span className="whitespace-nowrap text-xs tabular-nums" aria-live="polite">{index + 1} / {images.length}</span>
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={`Next ${title} screenshot`}><ChevronRight size={18} /></button>
          </div>
        </div>
        <p className="copy mt-1">{project.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5">
          <a href={project.demo} className="text-link" target="_blank" rel="noreferrer">
            {project.demoLabel} <ArrowUpRight size={16} />
          </a>
          {project.repository && (
            <a href={project.repository} className="text-link" target="_blank" rel="noreferrer">Source <ArrowUpRight size={16} /></a>
          )}
        </div>
        <details className="group mt-2 border-t border-zinc-200 dark:border-zinc-800">
          <summary className="flex cursor-pointer items-center justify-between py-4 text-sm font-medium">
            Project details <ChevronDown size={17} className="group-open:rotate-180" />
          </summary>
          <ul className="detail-list">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300"><strong className="font-semibold text-zinc-900 dark:text-zinc-100">Built with</strong> {project.stack}</p>
          <div className="mt-2 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-300">
            <span>{project.year} · {project.repository ? 'Public' : 'Private'} repository</span>
            {project.release && <a className="text-link" href={project.release} target="_blank" rel="noreferrer">Release <ArrowUpRight size={15} /></a>}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section sm:pt-12">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4">
        <h2>Selected projects</h2>
        <a href="https://github.com/kirisu111503" target="_blank" rel="noreferrer" className="text-link text-zinc-600 dark:text-zinc-300">
          <span><span className="hidden sm:inline">More on </span>GitHub</span> <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="grid items-start gap-9 md:grid-cols-2 md:gap-7">
        {projects.map(project => <Project key={project.title} project={project} />)}
      </div>
    </section>
  );
}
