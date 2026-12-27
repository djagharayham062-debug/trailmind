import type { Difficulty, Trail } from '../data/trails';

/** Folds case, accents and common Arabic spelling variants so typing is forgiving. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

/** Matches every word against names and locations in both languages. */
export function searchTrails(trails: Trail[], query: string, difficulty: Difficulty | 'all' = 'all'): Trail[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return trails.filter((trail) => {
    if (difficulty !== 'all' && trail.difficulty !== difficulty) return false;
    const haystack = normalize(
      [trail.name.en, trail.name.ar, trail.location.en, trail.location.ar].join(' '),
    );
    return words.every((word) => haystack.includes(word));
  });
}
