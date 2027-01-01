import { ArrowLeft, Info, TriangleAlert } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Difficulty } from '../components/Difficulty';
import { EmptyState } from '../components/EmptyState';
import { Notice } from '../components/Notice';
import { TrailArt } from '../components/TrailArt';
import { TrailMap } from '../components/TrailMap';
import { WeatherPanel } from '../components/WeatherPanel';
import { findTrail } from '../data/trails';
import { useI18n } from '../i18n';
import { setState, useAppState } from '../lib/store';

export function TrailScreen() {
  const { t, pick, km, metres, hours } = useI18n();
  const { hike } = useAppState();
  const navigate = useNavigate();
  const trail = findTrail(useParams().id);
  if (!trail) return <EmptyState title={t.common.notFoundTrail} to="/trails" action={t.common.seeTrails} />;

  const isActive = hike?.trailId === trail.id;
  const otherActive = Boolean(findTrail(hike?.trailId)) && !isActive;
  const start = () => {
    if (!isActive) setState({ hike: { trailId: trail.id, startedAt: Date.now() } });
    navigate(`/map/${trail.id}`);
  };

  const stats = [
    [t.trail.distance, km(trail.distanceKm)],
    [t.trail.duration, hours(trail.durationHours)],
    [t.trail.gain, metres(trail.elevationGainM)],
    [t.trail.highest, metres(Math.max(...trail.waypoints.map((point) => point.elevation)))],
  ];

  return (
    <article className="trail-detail">
      <div className="detail-image">
        <TrailArt id={trail.id} label={`${t.trail.imageAlt} ${pick(trail.name)}`} />
        <Link to="/trails" className="back" aria-label={t.common.seeTrails}><ArrowLeft aria-hidden className="flip" size={22} /></Link>
      </div>
      <div className="page detail-body">
        <header>
          <h1>{pick(trail.name)}</h1>
          <p className="muted">{pick(trail.location)}</p>
          <Difficulty level={trail.difficulty} />
        </header>
        <dl className="stats large">
          {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="lead">{pick(trail.summary)}</p>
        <Notice icon={TriangleAlert} tone="warn"><strong>{t.trail.caution}</strong><p>{pick(trail.caution)}</p></Notice>

        <section>
          <h2>{t.weather.title}</h2>
          <WeatherPanel key={trail.id} trail={trail} />
        </section>

        <section className="route-section">
          <div>
            <h2>{t.trail.route}</h2>
            <ol className="waypoints">
              {trail.waypoints.map((point) => (
                <li key={point.name.en}><span>{pick(point.name)}</span><span className="muted">{metres(point.elevation)}</span></li>
              ))}
            </ol>
            <h2>{t.trail.season}</h2>
            <p>{pick(trail.season)}</p>
          </div>
          <div className="map-preview">
            <TrailMap trail={trail} interactive={false} />
            <Link to={`/map/${trail.id}`} className="button quiet">{t.trail.openMap}</Link>
          </div>
        </section>
        <Notice icon={Info}>{t.trail.sample}</Notice>

        <div className="start-bar">
          {otherActive && <p>{t.trail.otherHike}</p>}
          <button type="button" className="button big" onClick={start}>
            {isActive ? t.trail.resume : otherActive ? t.trail.switchHike : t.trail.start}
          </button>
        </div>
      </div>
    </article>
  );
}
