import L from 'leaflet';
import { useEffect, useRef } from 'react';
import type { Trail } from '../data/trails';
import type { GpsFix } from '../hooks/useGeolocation';
import { useI18n } from '../i18n';

interface TrailMapProps {
  trail: Trail;
  /** False draws a still preview that doesn't trap page scrolling. */
  interactive?: boolean;
  fix?: GpsFix | null;
  /** Greys the marker when the position is no longer current. */
  fixIsOld?: boolean;
  /** Change `id` to move the view again, even to the same target. */
  focus?: { target: 'route' | 'me'; id: number };
  onTilesFailed?: (failed: boolean) => void;
}

/** Shows the whole route, with room above it for the place labels. */
const fitRoute = (map: L.Map, trail: Trail, animate: boolean) =>
  map.fitBounds(L.latLngBounds(trail.route), { paddingTopLeft: [44, 56], paddingBottomRight: [44, 28], animate });

/** Leaflet map with OpenStreetMap tiles. The route draws even without tiles. */
export function TrailMap({ trail, interactive = true, fix, fixIsOld = false, focus, onTilesFailed }: TrailMapProps) {
  const { t, pick } = useI18n();
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const me = useRef<{ dot: L.CircleMarker; halo: L.Circle } | null>(null);
  /** True until the hiker moves the map; until then it refits when its size changes. */
  const followRoute = useRef(true);
  const reportTiles = useRef(onTilesFailed);
  const latestFix = useRef(fix);

  useEffect(() => {
    reportTiles.current = onTilesFailed;
    latestFix.current = fix;
  });

  useEffect(() => {
    const instance = L.map(container.current!, {
      zoomControl: false,
      dragging: interactive,
      touchZoom: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive,
    });
    map.current = instance;
    instance.attributionControl.setPrefix(false);
    if (interactive) L.control.zoom({ position: 'topleft' }).addTo(instance);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    })
      .on('tileerror', () => reportTiles.current?.(true))
      .on('tileload', () => reportTiles.current?.(false))
      .addTo(instance);

    L.polyline(trail.route, { color: '#fff', weight: 9, opacity: 0.95, interactive: false }).addTo(instance);
    L.polyline(trail.route, { color: '#14653c', weight: 5, interactive: false }).addTo(instance);
    trail.waypoints.forEach((point, index) => {
      const isEnd = index === 0 || index === trail.waypoints.length - 1;
      const marker = L.circleMarker(point.position, {
        radius: isEnd ? 8 : 6, color: '#0f3326', weight: 3, fillColor: '#fff', fillOpacity: 1, interactive,
      }).addTo(instance);
      if (interactive) marker.bindTooltip(pick(point.name), { permanent: isEnd, direction: 'top', offset: [0, -8] });
    });

    followRoute.current = true;
    fitRoute(instance, trail, false);
    const element = container.current!;
    const release = () => { followRoute.current = false; };
    const gestures = ['pointerdown', 'wheel', 'keydown'] as const;
    gestures.forEach((type) => element.addEventListener(type, release, { passive: true }));
    const resize = new ResizeObserver(() => {
      instance.invalidateSize({ animate: false });
      if (followRoute.current) fitRoute(instance, trail, false);
    });
    resize.observe(element);

    return () => {
      resize.disconnect();
      gestures.forEach((type) => element.removeEventListener(type, release));
      instance.remove();
      map.current = null;
      me.current = null;
    };
  }, [trail, interactive, pick]);

  // `pick` is a dependency because changing language rebuilds the map.
  useEffect(() => {
    if (!map.current) return;
    if (!fix) {
      me.current?.dot.remove();
      me.current?.halo.remove();
      me.current = null;
      return;
    }
    if (!me.current) {
      me.current = {
        halo: L.circle(fix.position, { radius: fix.accuracyM, weight: 1, fillOpacity: 0.15, interactive: false }).addTo(map.current),
        dot: L.circleMarker(fix.position, { radius: 9, color: '#fff', weight: 3, fillOpacity: 1 }).bindTooltip(t.map.you).addTo(map.current),
      };
    }
    const color = fixIsOld ? '#6b7280' : '#1769e0';
    me.current.halo.setLatLng(fix.position).setRadius(fix.accuracyM).setStyle({ color, fillColor: color });
    me.current.dot.setLatLng(fix.position).setStyle({ fillColor: color });
  }, [fix, fixIsOld, pick, t, trail, interactive]);

  useEffect(() => {
    if (!map.current || !focus) return;
    followRoute.current = focus.target === 'route';
    if (focus.target === 'route') fitRoute(map.current, trail, true);
    else if (latestFix.current) map.current.setView(latestFix.current.position, 16);
  }, [focus, trail]);

  // Maps keep left-to-right controls in every language.
  return (
    <div className="map" dir="ltr" role={interactive ? 'application' : 'img'} aria-label={`${t.trail.mapLabel}: ${pick(trail.name)}`}>
      <div ref={container} className="map-canvas" inert={!interactive} />
    </div>
  );
}
