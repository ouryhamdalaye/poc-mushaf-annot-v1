# POC Mushaf Page + Annotations (Next.js App Router)

## Stack
- Next.js App Router
- React + TypeScript
- Local mock data in `/data`
- Persistence via `localStorage`

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run typecheck` — TypeScript check

## Data
- `data/surah.meta.json` — surah metadata
- `data/page.map.json` — verse key (S:A) → page number
- `data/verses.sample.json` — tokenized verse words for sample surahs

## Features implemented
- Page `/mushaf` with selectors (Sourate, Ayah début, Ayah fin) and button “Ouvrir”
- Page computation from `page.map.json` (tabs if multiple pages)
- Text rendering per verse, each word as `<span>` with `data-verse` and `data-word-index`
- Click word → context menu: Surligner / Souligner / Retirer
- Annotations persisted per page in `localStorage` with classes `annot--highlight` and `annot--underline`
- Tooltip on annotated words
- Session snapshot save/reopen and JSON export

## How annotations are stored
Key per page: `annotations:page:<pageNumber>` → `Annotation[]`

```ts
type Annotation = {
  verseKey: string; // "1:1"
  wordIndex: number; // 0-based
  type: 'highlight' | 'underline';
  createdAt: string; // ISO
}
```

## Session snapshot
Stored under `mushaf:sessions` list.

```ts
type SessionSnapshot = {
  id: string;
  createdAt: string;
  selection: { surah: number; fromAyah: number; toAyah: number };
  pages: number[];
  annotationsByPage: Record<number, Annotation[]>;
}
```

## Usage
1. `npm install`
2. `npm run dev`
3. Open `/mushaf`, select a range, click “Ouvrir”
4. Click a word to annotate; refresh to verify persistence
5. Save session and reopen later; export annotations as JSON

## Styling
Minimal Tailwind and CSS in `app/globals.css`. Arabic text is rendered with `dir="rtl"` and natural wrapping.

## Assumptions
- Sample data covers a subset of surahs/pages; code is designed to scale with more data.
- No backend is used; persistence is local only.
