'use client';

import React from 'react';
import { listSessions, saveSession } from '../lib/storage';
import type { SessionSelection, SessionSnapshot, Annotation } from '../lib/types';

export default function SessionBar({
  selection,
  pages,
  annotationsByPage,
  onOpenSession,
}: {
  selection: SessionSelection;
  pages: number[];
  annotationsByPage: Record<number, Annotation[]>;
  onOpenSession: (s: SessionSnapshot) => void;
}) {
  const [sessions, setSessions] = React.useState<SessionSnapshot[]>([]);
  React.useEffect(() => {
    setSessions(listSessions());
  }, []);

  function save() {
    const snap: SessionSnapshot = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      selection,
      pages,
      annotationsByPage,
    };
    saveSession(snap);
    setSessions(listSessions());
  }

  function exportCurrent() {
    const data = {
      selection,
      pages,
      annotationsByPage,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'annotations.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex items-center justify-between gap-4 py-2 max-w-4xl mx-auto">
      <div className="text-sm">Sourate {selection.surah} · {selection.fromAyah}–{selection.toAyah}</div>
      <div className="flex gap-2">
        <button className="border rounded px-3 py-1" onClick={save}>Sauvegarder session</button>
        <button className="border rounded px-3 py-1" onClick={exportCurrent}>Exporter annotations</button>
        <div className="relative">
          <details>
            <summary className="border rounded px-3 py-1 cursor-pointer select-none">Sessions</summary>
            <div className="absolute right-0 mt-1 w-64 max-h-64 overflow-auto bg-white dark:bg-black border rounded shadow p-2 text-sm z-40">
              {sessions.length === 0 && <div className="opacity-70">Aucune session</div>}
              {sessions.map((s) => (
                <button key={s.id} className="block w-full text-left px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10" onClick={() => onOpenSession(s)}>
                  {new Date(s.createdAt).toLocaleString()} · S{s.selection.surah} {s.selection.fromAyah}–{s.selection.toAyah}
                </button>
              ))}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
