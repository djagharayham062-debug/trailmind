import borders from '../data/borders.json';
import type { CountryCode } from '../data/emergency';
import type { LatLng } from '../data/trails';
import { distanceToRoute } from './geo';

/**
 * Simplified outlines (Natural Earth, public domain, via world-atlas), kept in
 * the app so this works offline. They can be several kilometres off near a
 * border and leave out tiny enclaves and islands, so results are suggestions and never
 * change the hiker’s choice.
 */
const outlines = borders as unknown as Record<CountryCode, LatLng[][]>;

/** Beyond this, a position is clearly outside a country, not just near its border. */
const CLEARLY_OUTSIDE_M = 50_000;

function isInside([lat, lng]: LatLng, rings: LatLng[][]): boolean {
  let inside = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [latA, lngA] = ring[i]!;
      const [latB, lngB] = ring[j]!;
      if (latA > lat !== latB > lat && lng < ((lngB - lngA) * (lat - latA)) / (latB - latA) + lngA) inside = !inside;
    }
  }
  return inside;
}

/** The country around a position, or null if it is none of the ones we have numbers for. */
export const countryAt = (position: LatLng): CountryCode | null =>
  (Object.keys(outlines) as CountryCode[]).find((code) => isInside(position, outlines[code])) ?? null;

export const isClearlyOutside = (position: LatLng, country: CountryCode): boolean =>
  !isInside(position, outlines[country]) &&
  outlines[country].every((ring) => distanceToRoute(position, ring) > CLEARLY_OUTSIDE_M);

export type CountryAdvice =
  | { kind: 'ok' }
  /** `byGps` is false when the only clue is the trail's own country. */
  | { kind: 'use'; country: CountryCode; byGps: boolean }
  /** No numbers fit: the hiker has to choose or look them up. */
  | { kind: 'choose' };

/** Decides whether the chosen emergency country fits. Position beats trail. */
export function adviseCountry(chosen: CountryCode | null, position: LatLng | null, trailCountry?: CountryCode): CountryAdvice {
  if (position) {
    const here = countryAt(position);
    if (here) return here === chosen ? { kind: 'ok' } : { kind: 'use', country: here, byGps: true };
    return chosen && !isClearlyOutside(position, chosen) ? { kind: 'ok' } : { kind: 'choose' };
  }
  if (trailCountry && trailCountry !== chosen) return { kind: 'use', country: trailCountry, byGps: false };
  return { kind: 'ok' };
}
