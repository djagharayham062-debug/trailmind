import { Link } from 'react-router-dom';
import type { Trail } from '../data/trails';
import { useI18n } from '../i18n';
import { Difficulty } from './Difficulty';
import { TrailArt } from './TrailArt';

export function TrailCard({ trail, to = `/trails/${trail.id}` }: { trail: Trail; to?: string }) {
  const { t, pick, km, metres, hours } = useI18n();
  return (
    <Link to={to} className="trail-card">
      <div className="trail-image"><TrailArt id={trail.id} /></div>
      <div className="trail-body">
        <h3>{pick(trail.name)}</h3>
        <p className="muted">{pick(trail.location)}</p>
        <dl className="stats">
          <div><dt>{t.trail.distance}</dt><dd>{km(trail.distanceKm)}</dd></div>
          <div><dt>{t.trail.duration}</dt><dd>{hours(trail.durationHours)}</dd></div>
          <div><dt>{t.trail.gain}</dt><dd>{metres(trail.elevationGainM)}</dd></div>
        </dl>
        <Difficulty level={trail.difficulty} />
      </div>
    </Link>
  );
}
