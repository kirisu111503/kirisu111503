import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="section-shell">
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 dark:border-zinc-800 py-6 text-sm text-zinc-600 dark:text-zinc-300">
        <p>© {new Date().getFullYear()} Christian A. Isiderio</p>
        <a href="#hero" className="text-link">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
