'use client';

import React, { useEffect, useState } from 'react';
import ContextMenu from './ContextMenu';
import { upsertAnnotation, removeAnnotation } from '../lib/storage';
import type { AnnotationType } from '../lib/types';
import { ANNOTATION_CLASS_BY_KEY, ANNOTATION_LABEL_BY_KEY } from '../lib/annotations';

export type WordSpanProps = {
  word: string;
  verseKey: string;
  wordIndex: number;
  pageNumber: number;
  initialClassName?: string;
};

export default function WordSpan({ word, verseKey, wordIndex, pageNumber, initialClassName }: WordSpanProps) {
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);
  const [annotClass, setAnnotClass] = useState<string>(initialClassName || '');
  const [annotType, setAnnotType] = useState<AnnotationType | undefined>(undefined);
  const selfId = `${verseKey}:${wordIndex}`;

  useEffect(() => {
    function onCloseAll(e: Event) {
      const src = (e as CustomEvent).detail?.sourceId as string | undefined;
      if (src && src !== selfId) setMenuPos(null);
    }
    window.addEventListener('app:contextmenu-close-all', onCloseAll as EventListener);
    return () => window.removeEventListener('app:contextmenu-close-all', onCloseAll as EventListener);
  }, [selfId]);

  function openMenu(e: React.MouseEvent) {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('app:contextmenu-close-all', { detail: { sourceId: selfId } }));
    setMenuPos({ x: e.clientX, y: e.clientY });
  }

  function handlePick(type: AnnotationType | 'remove') {
    setMenuPos(null);
    if (type === 'remove') {
      removeAnnotation(pageNumber, verseKey, wordIndex);
      setAnnotClass('');
      setAnnotType(undefined);
      return;
    }
    const cls = ANNOTATION_CLASS_BY_KEY[type] || '';
    setAnnotType(type);
    setAnnotClass(cls);
    upsertAnnotation(pageNumber, {
      verseKey,
      wordIndex,
      type,
      createdAt: new Date().toISOString(),
    });
  }

  const baseClasses = 'inline-block mx-1 align-baseline';
  const title = annotType ? ANNOTATION_LABEL_BY_KEY[annotType] : (annotClass === 'annot--highlight' ? 'Surligner' : annotClass === 'annot--underline' ? 'Souligner' : '');

  return (
    <>
      <span
        onClick={openMenu}
        data-verse={verseKey}
        data-word-index={wordIndex}
        className={`${baseClasses} ${annotClass}`}
        title={title}
      >
        {word}
      </span>
      <ContextMenu
        x={menuPos?.x || 0}
        y={menuPos?.y || 0}
        visible={!!menuPos}
        onPick={handlePick}
        onClose={() => setMenuPos(null)}
      />
    </>
  );
}
