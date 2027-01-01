import { describe, expect, it } from 'vitest';
import { trails, type LatLng } from '../data/trails';
import { adviseCountry, countryAt } from './country';

const algiers: LatLng = [36.75, 3.06];
const paris: LatLng = [48.86, 2.35];

describe('country check', () => {
  it('places every trail and some well-known cities', () => {
    for (const trail of trails) expect(countryAt(trail.route[0]!)).toBe(trail.country);
    expect(countryAt(algiers)).toBe('DZ');
    expect(countryAt([33.57, -7.59])).toBe('MA'); // Casablanca
    expect(countryAt([61.22, -149.9])).toBe('US'); // Anchorage
    expect(countryAt([39.22, 9.12])).toBe('IT'); // Cagliari
  });
  it('does not claim neighbours we have no numbers for', () => {
    expect(countryAt([36.8, 10.18])).toBeNull(); // Tunis
    expect(countryAt(paris)).toBeNull();
  });
  it('puts GPS before the trail’s country', () => {
    expect(adviseCountry('MA', algiers, 'MA')).toEqual({ kind: 'use', country: 'DZ', byGps: true });
    expect(adviseCountry('DZ', algiers, 'MA')).toEqual({ kind: 'ok' });
    expect(adviseCountry(null, null, 'MA')).toEqual({ kind: 'use', country: 'MA', byGps: false });
  });
  it('asks the hiker to choose when no numbers fit', () => {
    expect(adviseCountry('MA', paris)).toEqual({ kind: 'choose' });
    expect(adviseCountry(null, paris)).toEqual({ kind: 'choose' });
    expect(adviseCountry(null, null)).toEqual({ kind: 'ok' });
  });
  it('tolerates a coarse outline at the coast', () => {
    expect(adviseCountry('DZ', [36.95, 3.06])).toEqual({ kind: 'ok' }); // just offshore
  });
});
