import { CloudSun, ListChecks, Phone, Siren } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchForm } from '../components/SearchForm';
import { TrailCard } from '../components/TrailCard';
import { checklist } from '../data/checklist';
import { findTrail, trails } from '../data/trails';
import { useEmergency } from '../hooks/useEmergency';
import { useI18n } from '../i18n';
import { useAppState } from '../lib/store';

/** Contour lines around two summits, as on a topographic map. */
function Contours() {
  const rings = [0.18, 0.32, 0.46, 0.6, 0.74, 0.88, 1.02, 1.18, 1.36];
  return (
    <svg className="contours" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {rings.map((s, i) => (
        <path
          key={s}
          style={{ animationDelay: `${i * 70}ms` }}
          transform={`translate(400 190) scale(${s}) rotate(${i * 2.5})`}
          vectorEffect="non-scaling-stroke"
          d="M-250 20C-262-70-170-60-120-120S10-210 90-170 160-90 230-70 290 60 210 110 90 120 40 170-110 190-160 130-240 100-250 20Z"
        />
      ))}
    </svg>
  );
}

export function HomeScreen() {
  const { t, pick } = useI18n();
  const { checked, hike } = useAppState();
  const emergency = useEmergency();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const activeTrail = findTrail(hike?.trailId);

  const numbersHint = !emergency
    ? t.home.numbersUnset
    : `${pick(emergency.info.name)} · ${emergency.confirmedOn ? t.home.numbersReady : t.home.numbersUnconfirmed}`;

  const shortcuts = [
    { to: '/safety#checklist', Icon: ListChecks, title: t.home.checklist, hint: `${checked.length}/${checklist.length} ${t.safety.progress}` },
    { to: '/safety#numbers', Icon: Phone, title: t.home.numbers, hint: numbersHint },
    { to: '/safety#weather', Icon: CloudSun, title: t.home.weather, hint: t.home.weatherHint },
  ];

  return (
    <>
      <section className="hero">
        <Contours />
        <div className="hero-inner">
          <h1>{t.home.title}</h1>
          <p>{t.home.lead}</p>
          <SearchForm value={query} onChange={setQuery} onSubmit={() => navigate(`/trails?q=${encodeURIComponent(query.trim())}`)} />
        </div>
      </section>

      <div className="page">
        {activeTrail && (
          <Link className="resume" to={`/map/${activeTrail.id}`}>
            <span><small>{t.home.resume}</small><strong>{pick(activeTrail.name)}</strong></span>
            <span className="button small">{t.home.resumeAction}</span>
          </Link>
        )}

        <section aria-labelledby="safety-heading">
          <h2 id="safety-heading">{t.home.safety}</h2>
          <div className="shortcuts">
            <Link to="/sos" className="sos-link">
              <Siren aria-hidden size={28} />
              <span><strong>{t.home.sos}</strong><small>{t.home.sosHint}</small></span>
            </Link>
            <ul>
              {shortcuts.map(({ to, Icon, title, hint }) => (
                <li key={to}>
                  <Link to={to}><Icon aria-hidden size={22} /><span><strong>{title}</strong><small>{hint}</small></span></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="featured-heading">
          <div className="heading-row">
            <h2 id="featured-heading">{t.home.featured}</h2>
            <Link to="/trails">{t.home.seeAll}</Link>
          </div>
          <div className="carousel">
            {trails.filter((trail) => trail.featured).map((trail) => <TrailCard key={trail.id} trail={trail} />)}
          </div>
        </section>
      </div>
    </>
  );
}
