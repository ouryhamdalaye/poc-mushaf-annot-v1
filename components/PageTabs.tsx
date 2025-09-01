'use client';

import React, { useState } from 'react';
import MushafPage from './MushafPage';

export default function PageTabs({ pages }: { pages: number[] }) {
  const [active, setActive] = useState(0);
  if (pages.length === 0) return null;
  if (pages.length === 1) return <MushafPage pageNumber={pages[0]} />;
  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {pages.map((p, i) => (
          <button
            key={p}
            className={`shrink-0 px-4 py-2 rounded-full border transition-colors ${i === active ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white' : 'bg-transparent text-current border-black/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10'}`}
            onClick={() => setActive(i)}
            aria-current={i === active ? 'page' : undefined}
          >
            Page {p}
          </button>
        ))}
      </div>
      <MushafPage pageNumber={pages[active]} />
    </div>
  );
}
