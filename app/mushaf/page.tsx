'use client';

import React from 'react';
import SurahPicker from '../../components/SurahPicker';
import PageTabs from '../../components/PageTabs';
import SessionBar from '../../components/SessionBar';
import { pagesForRange } from '../../lib/pageMapping';
import { getAnnotations } from '../../lib/storage';
import type { Annotation, SessionSelection, SessionSnapshot } from '../../lib/types';

export default function MushafPageRoute() {
  const [selection, setSelection] = React.useState<SessionSelection>({ surah: 1, fromAyah: 1, toAyah: 7 });
  const [pages, setPages] = React.useState<number[]>(pagesForRange(1, 1, 7));
  const [annotationsByPage, setAnnotationsByPage] = React.useState<Record<number, Annotation[]>>({});

  React.useEffect(() => {
    setPages(pagesForRange(selection.surah, selection.fromAyah, selection.toAyah));
  }, [selection]);

  React.useEffect(() => {
    const next: Record<number, Annotation[]> = {};
    pages.forEach((p) => {
      next[p] = getAnnotations(p);
    });
    setAnnotationsByPage(next);
  }, [pages]);

  React.useEffect(() => {
    function onUpdate(e: Event) {
      const pageNumber = (e as CustomEvent).detail?.pageNumber as number | undefined;
      if (!pageNumber) return;
      setAnnotationsByPage((prev) => ({ ...prev, [pageNumber]: getAnnotations(pageNumber) }));
    }
    window.addEventListener('annotations:update', onUpdate as EventListener);
    return () => window.removeEventListener('annotations:update', onUpdate as EventListener);
  }, []);

  function handleOpenSession(s: SessionSnapshot) {
    setSelection(s.selection);
    setPages(s.pages);
    setAnnotationsByPage(s.annotationsByPage);
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-4">
      <h1 className="text-xl sm:text-2xl font-semibold">POC Mushaf · Annotations</h1>
      <div className="flex flex-col items-center justify-between gap-3">
        <SurahPicker value={selection} onChange={setSelection} />
        <button
          className="border rounded px-4 py-2 bg-black text-white dark:bg-white dark:text-black"
          onClick={() => setPages(pagesForRange(selection.surah, selection.fromAyah, selection.toAyah))}
        >
          Ouvrir
        </button>
      </div>
      {/* <SessionBar selection={selection} pages={pages} annotationsByPage={annotationsByPage} onOpenSession={handleOpenSession} />
      {pages.length > 0 && (
        <div className="mb-2 text-sm opacity-80">Pages: {pages.join(', ')} · {pages.map((p) => (annotationsByPage[p]?.length || 0)).reduce((a, b) => a + b, 0)} annotations</div>
      )} */}
      <PageTabs pages={pages} />
    </div>
  );
}
