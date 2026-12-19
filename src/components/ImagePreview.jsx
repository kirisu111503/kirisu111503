import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ImagePreview({ title, src, alt, index = 0, count = 1, onStep, children, label, className }) {
  const dialog = useRef(null);

  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current.showModal()} aria-label={label}>
        {children}
      </button>
      <dialog ref={dialog} aria-label={title} className="m-auto max-h-none max-w-none bg-transparent text-white backdrop:bg-black/90"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') onStep?.(1);
          if (event.key === 'ArrowLeft') onStep?.(-1);
        }}>
        <div className="mb-3 flex items-center justify-between gap-3 text-sm font-medium">
          {title}
          <button type="button" onClick={() => dialog.current.close()} className="icon-btn hover:bg-white/20" aria-label="Close preview">
            <X size={22} />
          </button>
        </div>
        <img src={src} alt={alt} className="max-h-[70dvh] max-w-[92vw] rounded-lg" />
        {count > 1 && (
          <div className="mt-3 flex items-center justify-center gap-4 text-sm">
            <button type="button" onClick={() => onStep(-1)} className="icon-btn hover:bg-white/20" aria-label="Previous screenshot"><ChevronLeft /></button>
            <span aria-live="polite">{index + 1} / {count}</span>
            <button type="button" onClick={() => onStep(1)} className="icon-btn hover:bg-white/20" aria-label="Next screenshot"><ChevronRight /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
