import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Scan } from 'lucide-react';

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const pixelsPerSecond = 22;

function StackIcon({ icon: Icon }) {
  if (!Icon.path) return <Icon aria-hidden="true" size={32} strokeWidth={1.7} className="text-[#d9431d] dark:text-[#ff8665]" />;

  const darkLogo = ['000000', '181717', '2D3748', '412991', '111F68'].includes(Icon.hex);
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill={`#${Icon.hex}`} className={`size-8 ${darkLogo ? 'dark:fill-zinc-100' : ''}`}>
      <path d={Icon.path} />
    </svg>
  );
}

export default function StackCarousel({ tools }) {
  const track = useRef(null);
  const drag = useRef(null);
  const scrollTarget = useRef(null);
  const resumeAt = useRef(0);
  const [reduced, setReduced] = useState(motionPreference.matches);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [centered, setCentered] = useState(0);

  useEffect(() => {
    const row = track.current;
    const updateMotion = () => setReduced(motionPreference.matches);
    motionPreference.addEventListener('change', updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(row);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const row = track.current;
    let width = row.firstElementChild.getBoundingClientRect().width;
    function update() {
      // Keep the clicked logo selected while the other logos pass through the center.
      if (scrollTarget.current !== null && Math.abs(row.scrollLeft - scrollTarget.current) > 1) return;
      scrollTarget.current = null;
      const center = row.scrollLeft + row.clientWidth / 2;
      setCentered(Math.floor(center / width));
    }
    const resize = new ResizeObserver(() => {
      scrollTarget.current = null;
      width = row.firstElementChild.getBoundingClientRect().width;
      update();
    });
    resize.observe(row);
    row.addEventListener('scroll', update);
    return () => {
      resize.disconnect();
      row.removeEventListener('scroll', update);
    };
  }, [tools]);

  useEffect(() => {
    if (reduced || paused || hovered || focused || !visible) return;
    const row = track.current;
    let frame;
    let last = performance.now();
    let fraction = 0;

    function advance(now) {
      const elapsed = Math.min(64, now - last);
      last = now;
      if (now >= resumeAt.current && !drag.current) {
        // Accumulate subpixel movement on browsers that round scrollLeft.
        fraction += elapsed * pixelsPerSecond / 1000;
        const step = Math.floor(fraction);
        if (step > 0) {
          scrollTarget.current = null;
          fraction -= step;
          const cycle = row.scrollWidth / 2;
          row.scrollTo({ left: (row.scrollLeft + step) % cycle, behavior: 'instant' });
        }
      }
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [reduced, paused, hovered, focused, visible]);

  function hold() {
    scrollTarget.current = null;
    resumeAt.current = performance.now() + 3000;
  }

  function select(index, keyboard = false) {
    hold();
    const row = track.current;
    const width = row.firstElementChild.getBoundingClientRect().width;
    const left = (index + 0.5) * width - row.clientWidth / 2;
    const cycle = width * tools.length;
    // Switch copies first if this item needs more room to reach the center.
    const shift = left < -1 ? 1 : left > row.scrollWidth - row.clientWidth + 1 ? -1 : 0;
    if (shift) {
      row.scrollTo({ left: row.scrollLeft + shift * cycle, behavior: 'instant' });
    }
    const selected = index + shift * tools.length;
    setCentered(selected);
    scrollTarget.current = left + shift * cycle;
    row.scrollTo({ left: scrollTarget.current, behavior: reduced ? 'instant' : 'smooth' });
    if (keyboard) row.children[selected].querySelector('button').focus({ preventScroll: true });
  }

  function handleKey(event) {
    switch (event.key) {
      case 'ArrowLeft': select(centered - 1, true); break;
      case 'ArrowRight': select(centered + 1, true); break;
      case 'Home': select(tools.length, true); break;
      case 'End': select(tools.length - 1, true); break;
      default: return;
    }
    event.preventDefault();
  }

  function startDrag(event) {
    scrollTarget.current = null;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !event.target.closest('li')) return;
    const row = event.currentTarget;
    drag.current = { x: event.clientX, left: row.scrollLeft };
  }

  function dragRow(event) {
    if (!drag.current) return;
    const row = event.currentTarget;
    const distance = drag.current.x - event.clientX;
    // Capture only after a drag starts, leaving normal clicks on the button.
    if (!row.hasPointerCapture(event.pointerId)) {
      if (Math.abs(distance) < 5) return;
      row.setPointerCapture(event.pointerId);
      row.dataset.dragging = 'true';
    }
    row.scrollTo({ left: drag.current.left + distance, behavior: 'instant' });
  }

  function endDrag(event) {
    if (drag.current) hold();
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  // Expose one set of technologies to assistive software, including the active copy.
  const first = Math.max(0, Math.min(tools.length, centered - Math.floor(tools.length / 2)));

  return (
    <div className="mt-8" role="region" aria-roledescription="carousel" aria-labelledby="stack-title"
      onFocus={event => setFocused(event.target.matches(':focus-visible'))} onBlur={() => setFocused(false)}>
      <div className="mb-3 flex items-center justify-between">
        <h3 id="stack-title">Tech stack</h3>
        <div className="flex gap-2">
          {!reduced && (
            <button type="button" className="stack-arrow" onClick={() => {
              setPaused(!paused);
              setFocused(false);
              resumeAt.current = 0;
            }}
              aria-label={paused ? 'Play tech stack' : 'Pause tech stack'} aria-controls="stack-track">
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
          <button type="button" className="stack-arrow" onClick={() => select(centered - 1)}
            aria-label="Previous technologies" aria-controls="stack-track"><ChevronLeft size={18} /></button>
          <button type="button" className="stack-arrow" onClick={() => select(centered + 1)}
            aria-label="Next technologies" aria-controls="stack-track"><ChevronRight size={18} /></button>
        </div>
      </div>
      <ul id="stack-track" ref={track} aria-label="Technologies" onKeyDown={handleKey}
        onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
        onPointerLeave={event => {
          setHovered(false);
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) endDrag(event);
        }}
        onPointerDown={startDrag} onPointerMove={dragRow} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
        onWheel={hold} onTouchStart={() => { resumeAt.current = Infinity; }} onTouchEnd={hold} onTouchCancel={hold}
        className="stack-track grid grid-flow-col auto-cols-[33.3333%] sm:auto-cols-[20%] lg:auto-cols-[14.2857%]">
        {tools.concat(tools).map(([name, icon], index) => (
          <li key={index} aria-hidden={index < first || index >= first + tools.length || undefined}
            data-centered={index === centered || undefined} className="stack-item">
            <button type="button" aria-pressed={index === centered} tabIndex={index === centered ? 0 : -1}
              onMouseDown={event => event.preventDefault()} onClick={() => select(index)}
              className="flex w-full flex-col items-center gap-2 rounded-lg px-1 py-4 text-center text-[0.8125rem] font-medium focus-visible:-outline-offset-2 sm:text-sm">
              <span className="stack-logo">
                <Scan aria-hidden="true" size={80} strokeWidth={0.7} className="stack-frame" />
                <StackIcon icon={icon} />
              </span>
              <span className="first-letter:uppercase">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
