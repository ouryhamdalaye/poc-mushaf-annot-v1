import pageMapJson from '../data/page.map.json';
import versesJson from '../data/verses.sample.json';
import type { PageMap, VersesMap } from './types';

const pageMap: PageMap = pageMapJson as unknown as PageMap;
const verses: VersesMap = versesJson as unknown as VersesMap;

export function verseKey(surah: number, ayah: number): string {
  return `${surah}:${ayah}`;
}

export function pagesForRange(surah: number, fromAyah: number, toAyah: number): number[] {
  const pages = new Set<number>();
  for (let a = fromAyah; a <= toAyah; a += 1) {
    const key = verseKey(surah, a);
    const page = pageMap[key];
    if (page) pages.add(page);
  }
  return Array.from(pages).sort((a, b) => a - b);
}

export function versesForPage(pageNumber: number): string[] {
  return Object.entries(pageMap)
    .filter(([, page]) => page === pageNumber)
    .map(([key]) => key)
    .sort((a, b) => {
      const [sa, aa] = a.split(':').map((n) => parseInt(n, 10));
      const [sb, ab] = b.split(':').map((n) => parseInt(n, 10));
      if (sa !== sb) return sa - sb;
      return aa - ab;
    });
}

export function getTokensForVerse(key: string): string[] {
  return verses[key] || [];
}
