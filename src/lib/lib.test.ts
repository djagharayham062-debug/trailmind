import { describe, expect, it } from 'vitest';
import { countryCodes, emergencyByCountry } from '../data/emergency';
import { trails } from '../data/trails';
import { distanceBetween, distanceToRoute } from './geo';
import { isValidPhone, smsLink, telLink } from './phone';
import { searchTrails } from './search';

const ids = (query: string, level?: 'easy' | 'moderate' | 'hard') =>
  searchTrails(trails, query, level).map((trail) => trail.id);

describe('search', () => {
  it('finds trails by name or location in English', () => {
    expect(ids('toubkal')).toEqual(['toubkal']);
    expect(ids('ITALY')).toEqual(['sorapis']);
    expect(ids('fuji yamanashi')).toEqual(['fuji-yoshida']);
  });
  it('finds trails in Arabic, whichever alef or ta marbuta is typed', () => {
    expect(ids('الأردن')).toEqual(['petra-monastery']);
    expect(ids('الاردن')).toEqual(['petra-monastery']);
    expect(ids('بحيره سورابيس')).toEqual(['sorapis']);
  });
  it('combines text with difficulty and handles no matches', () => {
    expect(ids('', 'easy')).toEqual(['hooker-valley']);
    expect(ids('toubkal', 'easy')).toEqual([]);
    expect(ids('  ')).toHaveLength(trails.length);
  });
});

describe('geo', () => {
  it('measures one degree of latitude as about 111 km', () => {
    expect(distanceBetween([0, 0], [1, 0])).toBeCloseTo(111_195, -2);
  });
  it('measures to the line, not only its corners', () => {
    const route: [number, number][] = [[0, 0], [0, 0.1]];
    expect(distanceToRoute([0, 0.05], route)).toBeLessThan(1);
    expect(distanceToRoute([0.001, 0.05], route)).toBeCloseTo(111, 0);
  });
});

describe('phone', () => {
  it('validates numbers', () => {
    for (const ok of ['112', '+212 600-000-000', '(02) 123 4567']) expect(isValidPhone(ok)).toBe(true);
    for (const bad of ['', '1', 'abc', '112;x', '+', '1'.repeat(16)]) expect(isValidPhone(bad)).toBe(false);
  });
  it('builds dialler and message links', () => {
    expect(telLink('+212 600-000')).toBe('tel:+212600000');
    expect(smsLink('112', 'a b&c')).toBe('sms:112?body=a%20b%26c');
  });
});

describe('sample data', () => {
  it('has unique trails whose waypoints sit on their route', () => {
    expect(new Set(trails.map((trail) => trail.id)).size).toBe(trails.length);
    for (const trail of trails) {
      for (const point of trail.waypoints) expect(distanceToRoute(point.position, trail.route)).toBeLessThan(5);
    }
  });
  it('has valid numbers and an https source for every country', () => {
    for (const code of countryCodes) {
      const { services, source } = emergencyByCountry[code];
      expect(services.length).toBeGreaterThan(0);
      expect(services.every((service) => isValidPhone(service.number))).toBe(true);
      expect(source.url).toMatch(/^https:/);
    }
  });
});
