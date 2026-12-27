import { LocateFixed, LocateOff, MapPinned, Route as RouteIcon, Siren, TriangleAlert, WifiOff } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { Notice } from '../components/Notice';
import { TrailCard } from '../components/TrailCard';
import { TrailMap } from '../components/TrailMap';
import { emergencyByCountry } from '../data/emergency';
import { findTrail, trails, type Trail } from '../data/trails';
import { useGeolocation } from '../hooks/useGeolocation';
import { useNow } from '../hooks/useNow';
import { useOnline } from '../hooks/useOnline';
import { useI18n } from '../i18n';
import { distanceToRoute } from '../lib/geo';
import { setState, useAppState } from '../lib/store';

/** After this long without an update, the marker is shown as out of date. */
const OLD_FIX_MS = 60_000;

export function MapScreen() {
  const { t } = useI18n();
  const { id } = useParams();
  const { hike } = useAppState();
  const trail = findTrail(id ?? hike?.trailId);

  if (trail) return <TrailNavigator key={trail.id} trail={trail} />;
  if (id) return <EmptyState title={t.common.notFoundTrail} to="/trails" action={t.common.seeTrails} />;
  return (
    <div className="page">
      <h1>{t.map.title}</h1>
      <p>{t.map.choose}</p>
      <div className="trail-grid">
        {trails.map((item) => <TrailCard key={item.id} trail={item} to={`/map/${item.id}`} />)}
      </div>
    </div>
  );
}

function clock(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(total / 3600)}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`;
}

function TrailNavigator({ trail }: { trail: Trail }) {
  const { t, pick, distance, ago } = useI18n();
  const { hike, country } = useAppState();
  const online = useOnline();
  const now = useNow();
  const gps = useGeolocation();
  const [tilesFailed, setTilesFailed] = useState(false);
  const [focus, setFocus] = useState<{ target: 'route' | 'me'; id: number }>();
  const [ending, setEnding] = useState(false);

  const active = hike?.trailId === trail.id ? hike : null;
  const { status, fix } = gps;
  const fixAge = fix ? Math.max(0, now - fix.timestamp) : 0;
  const lookAt = (target: 'route' | 'me') => setFocus({ target, id: Date.now() });
  const gpsFailed = status === 'denied' || status === 'unavailable' || status === 'insecure' || status === 'unsupported' || status === 'lost';

  return (
    <div className="navigator">
      <div className="map-area">
        <TrailMap
          trail={trail} fix={fix} fixIsOld={status === 'lost' || fixAge > OLD_FIX_MS}
          focus={focus} onTilesFailed={setTilesFailed}
        />

        <div className="map-tools">
          <Link to="/sos" className="map-sos"><Siren aria-hidden size={20} />{t.map.sos}</Link>
          <button type="button" aria-label={t.map.showRoute} title={t.map.showRoute} onClick={() => lookAt('route')}><RouteIcon aria-hidden size={22} /></button>
          {fix && <button type="button" aria-label={t.map.centre} title={t.map.centre} onClick={() => lookAt('me')}><LocateFixed aria-hidden size={22} /></button>}
        </div>
      </div>

      <section className="map-panel">
        <div className="panel-title">
          <div>
            <h1>{pick(trail.name)}</h1>
            <p className="muted small-text">{t.map.approximate}</p>
          </div>
          <div className="elapsed">
            <small>{active ? t.map.elapsed : t.map.preview}</small>
            {active && <strong dir="ltr">{clock(now - active.startedAt)}</strong>}
          </div>
        </div>

        {!online ? (
          <Notice icon={WifiOff} tone="warn">{t.map.offline}</Notice>
        ) : (
          tilesFailed && <Notice icon={WifiOff} tone="warn">{t.map.tiles}</Notice>
        )}

        {fix && (
          <dl className="stats">
            <div><dt>{t.map.toRoute}</dt><dd>{distance(distanceToRoute(fix.position, trail.route))}</dd></div>
            <div><dt>{t.map.accuracy}</dt><dd>± {distance(fix.accuracyM)}</dd></div>
            <div><dt>{t.map.updated}</dt><dd>{ago(Math.floor(fixAge / 1000))}</dd></div>
          </dl>
        )}
        {status !== 'active' && (
          <Notice icon={gpsFailed ? LocateOff : MapPinned} tone={gpsFailed ? 'warn' : 'info'}>{t.map[status]}</Notice>
        )}

        {active && country !== trail.country && (
          <Notice icon={TriangleAlert} tone="warn">
            <p>{country ? `${t.map.numbersMismatch} ${pick(emergencyByCountry[country].name)}.` : t.map.numbersMissing}</p>
            <button type="button" className="button small" onClick={() => setState({ country: trail.country })}>
              {t.map.useCountry} {pick(emergencyByCountry[trail.country].name)}
            </button>
          </Notice>
        )}

        {ending ? (
          <div className="row" role="group" aria-label={t.map.endConfirm}>
            <p className="grow"><strong>{t.map.endConfirm}</strong></p>
            <button type="button" className="button" onClick={() => { setState({ hike: null }); setEnding(false); }}>{t.map.endYes}</button>
            <button type="button" className="button quiet" onClick={() => setEnding(false)}>{t.map.endNo}</button>
          </div>
        ) : (
          <div className="row">
            {status !== 'active' && status !== 'locating' && status !== 'unsupported' && status !== 'insecure' && (
              <button type="button" className="button" onClick={gps.start}>
                <LocateFixed aria-hidden size={20} />{status === 'idle' ? t.map.locate : t.map.relocate}
              </button>
            )}
            {active ? (
              <button type="button" className="button quiet" onClick={() => setEnding(true)}>{t.map.end}</button>
            ) : (
              <Link className="button quiet" to={`/trails/${trail.id}`}>{t.common.details}</Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
