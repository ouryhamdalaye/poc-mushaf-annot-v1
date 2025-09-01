export type AnnotationType = 'highlight' | 'underline' | 'faute' | 'hesitation' | 'tajweed';

export type Annotation = {
  verseKey: string;
  wordIndex: number;
  type: AnnotationType;
  createdAt: string;
};

export type SessionSelection = {
  surah: number;
  fromAyah: number;
  toAyah: number;
};

export type SessionSnapshot = {
  id: string;
  createdAt: string;
  selection: SessionSelection;
  pages: number[];
  annotationsByPage: Record<number, Annotation[]>;
};

export type SurahMeta = {
  number: number;
  nameArabic: string;
  nameSimple: string;
  ayahCount: number;
};

export type VersesMap = Record<string, string[]>;

export type PageMap = Record<string, number>;
