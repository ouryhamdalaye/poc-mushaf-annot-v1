'use client';

import React from 'react';
import type { AnnotationType } from '../lib/types';
import { ANNOTATION_DEFS } from '../lib/annotations';

export type ContextMenuProps = {
  x: number;
  y: number;
  visible: boolean;
  onPick: (type: AnnotationType | 'remove') => void;
  onClose: () => void;
};

export default function ContextMenu({ x, y, visible, onPick, onClose }: ContextMenuProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number }>({ x, y });

  React.useEffect(() => {
    if (!visible) return;
    setPos({ x, y });
    const id = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pad = 8;
      let nx = x;
      let ny = y;
      if (nx + rect.width + pad > window.innerWidth) nx = Math.max(pad, window.innerWidth - rect.width - pad);
      if (ny + rect.height + pad > window.innerHeight) ny = Math.max(pad, window.innerHeight - rect.height - pad);
      if (nx < pad) nx = pad;
      if (ny < pad) ny = pad;
      setPos({ x: nx, y: ny });
    });
    return () => cancelAnimationFrame(id);
  }, [visible, x, y]);

  React.useEffect(() => {
    if (!visible) return;
    function onDocClick(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) onClose();
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [visible, onClose]);

  if (!visible) return null;
  return (
    <div
      ref={ref}
      style={{ position: 'fixed', top: pos.y, left: pos.x, zIndex: 50, maxWidth: 240 }}
      className="bg-white dark:bg-black border border-black/10 dark:border-white/15 rounded shadow p-2 text-sm"
      onMouseLeave={onClose}
    >
      {ANNOTATION_DEFS.filter(d => ['faute','hesitation','tajweed'].includes(d.key)).map((d) => (
        <button
          key={d.key}
          className="block w-full text-left px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10"
          onClick={() => onPick(d.key)}
        >
          {d.label}
        </button>
      ))}
      <div className="h-px my-1 bg-black/10 dark:bg-white/15" />
      <button className="block w-full text-left px-2 py-1 hover:bg-black/5 dark:hover:bg-white/10" onClick={() => onPick('remove')}>Retirer</button>
    </div>
  );
}
