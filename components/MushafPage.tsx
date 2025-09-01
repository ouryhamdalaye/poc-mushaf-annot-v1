'use client';

import React, { useMemo } from 'react';
import { getAnnotations } from '../lib/storage';
import { getTokensForVerse, versesForPage } from '../lib/pageMapping';
import WordSpan from './WordSpan';
import type { AnnotationType } from '../lib/types';
import { ANNOTATION_CLASS_BY_KEY } from '../lib/annotations';

export type MushafPageProps = {
  pageNumber: number;
};

export default function MushafPage({ pageNumber }: MushafPageProps) {
  const annotations = useMemo(() => getAnnotations(pageNumber), [pageNumber]);
  const annotTypeFor = (key: string, idx: number) => annotations.find((a) => a.verseKey === key && a.wordIndex === idx)?.type as AnnotationType | undefined;
  const verses = useMemo(() => versesForPage(pageNumber), [pageNumber]);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-xl border border-black/10 dark:border-white/10 shadow-md bg-[#fbf6e9] text-2xl sm:text-3xl leading-[2.2] sm:leading-[2.4] p-4 sm:p-6">
        <div className="space-y-6" dir="rtl">
          {verses.map((key) => {
            const tokens = getTokensForVerse(key);
            return (
              <div key={key} className="">
                {tokens.map((w, i) => {
                  const t = annotTypeFor(key, i);
                  const initialClass = t ? (ANNOTATION_CLASS_BY_KEY[t] || '') : '';
                  return (
                    <WordSpan
                      key={`${key}-${i}`}
                      word={w}
                      verseKey={key}
                      wordIndex={i}
                      pageNumber={pageNumber}
                      initialClassName={initialClass}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
