import { Annotation, SessionSnapshot } from './types';

const ANNOTATIONS_PREFIX = 'annotations:page:';
const SESSIONS_KEY = 'mushaf:sessions';

export function getAnnotations(pageNumber: number): Annotation[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${ANNOTATIONS_PREFIX}${pageNumber}`);
    return raw ? (JSON.parse(raw) as Annotation[]) : [];
  } catch {
    return [];
  }
}

export function setAnnotations(pageNumber: number, annotations: Annotation[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`${ANNOTATIONS_PREFIX}${pageNumber}`, JSON.stringify(annotations));
  window.dispatchEvent(new CustomEvent('annotations:update', { detail: { pageNumber } }));
}

export function saveSession(snapshot: SessionSnapshot): void {
  if (typeof window === 'undefined') return;
  const list = listSessions();
  const existingIndex = list.findIndex((s) => s.id === snapshot.id);
  if (existingIndex >= 0) {
    list[existingIndex] = snapshot;
  } else {
    list.unshift(snapshot);
  }
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(list));
}

export function listSessions(): SessionSnapshot[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? (JSON.parse(raw) as SessionSnapshot[]) : [];
  } catch {
    return [];
  }
}

export function removeAnnotation(pageNumber: number, verseKey: string, wordIndex: number): void {
  const list = getAnnotations(pageNumber).filter(
    (a) => !(a.verseKey === verseKey && a.wordIndex === wordIndex)
  );
  setAnnotations(pageNumber, list);
}

export function upsertAnnotation(pageNumber: number, annotation: Annotation): void {
  const list = getAnnotations(pageNumber);
  const idx = list.findIndex((a) => a.verseKey === annotation.verseKey && a.wordIndex === annotation.wordIndex);
  if (idx >= 0) {
    list[idx] = annotation;
  } else {
    list.push(annotation);
  }
  setAnnotations(pageNumber, list);
}
