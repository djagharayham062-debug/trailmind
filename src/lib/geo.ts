import type { LatLng } from '../data/trails';

const EARTH_RADIUS_M = 6_371_000;
const toRad = (degrees: number) => (degrees * Math.PI) / 180;

/** Great-circle distance in metres. */
export function distanceBetween([lat1, lng1]: LatLng, [lat2, lng2]: LatLng): number {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** Shortest distance in metres from a point to a route line. */
export function distanceToRoute(point: LatLng, route: LatLng[]): number {
  if (route.length === 0) return Infinity;
  const scaleLng = Math.cos(toRad(point[0]));
  let best = Math.min(...route.map((vertex) => distanceBetween(point, vertex)));

  for (let i = 1; i < route.length; i++) {
    const [aLat, aLng] = route[i - 1]!;
    const [bLat, bLng] = route[i]!;
    // Project onto the segment on a local flat plane; fine at trail scale.
    const dx = (bLng - aLng) * scaleLng;
    const dy = bLat - aLat;
    const px = (point[1] - aLng) * scaleLng;
    const py = point[0] - aLat;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) continue;
    const t = Math.max(0, Math.min(1, (px * dx + py * dy) / lengthSquared));
    best = Math.min(best, distanceBetween(point, [aLat + t * (bLat - aLat), aLng + t * (bLng - aLng)]));
  }
  return best;
}

export const formatCoordinates = ([lat, lng]: LatLng) => `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
