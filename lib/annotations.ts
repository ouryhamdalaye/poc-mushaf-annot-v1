import type { AnnotationType } from './types';

export type AnnotationDef = {
  key: AnnotationType;
  label: string;
  className: string;
  color: string;
};

export const ANNOTATION_DEFS: AnnotationDef[] = [
  { key: 'faute', label: 'Faute', className: 'annot--faute', color: '#ef4444' },
  { key: 'hesitation', label: 'Hésitation', className: 'annot--hesitation', color: '#f59e0b' },
  { key: 'tajweed', label: 'Tajweed', className: 'annot--tajweed', color: '#3b82f6' },
  // legacy mappings for compatibility
  { key: 'highlight', label: 'Surligner', className: 'annot--highlight', color: 'rgba(255, 215, 0, .35)' },
  { key: 'underline', label: 'Souligner', className: 'annot--underline', color: 'currentColor' },
];

export const ANNOTATION_CLASS_BY_KEY = Object.fromEntries(
  ANNOTATION_DEFS.map((d) => [d.key, d.className])
) as Record<AnnotationType, string>;

export const ANNOTATION_LABEL_BY_KEY = Object.fromEntries(
  ANNOTATION_DEFS.map((d) => [d.key, d.label])
) as Record<AnnotationType, string>;

export function resolveInitialClass(type: AnnotationType | undefined): string {
  if (!type) return '';
  return ANNOTATION_CLASS_BY_KEY[type] || '';
}
