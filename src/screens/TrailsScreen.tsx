import { useSearchParams } from 'react-router-dom';
import { SearchForm } from '../components/SearchForm';
import { TrailCard } from '../components/TrailCard';
import { trails, type Difficulty } from '../data/trails';
import { useI18n } from '../i18n';
import { searchTrails } from '../lib/search';

const levels = ['all', 'easy', 'moderate', 'hard'] as const;

export function TrailsScreen() {
  const { t } = useI18n();
  // Kept in the URL so the back button returns to the same results.
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const level = levels.find((value) => value === params.get('level')) ?? 'all';
  const results = searchTrails(trails, query, level);

  const update = (q: string, nextLevel: Difficulty | 'all') => {
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    if (nextLevel !== 'all') next.set('level', nextLevel);
    setParams(next, { replace: true });
  };

  return (
    <div className="page">
      <h1>{t.trails.title}</h1>
      <SearchForm value={query} onChange={(value) => update(value, level)} />
      <div className="chips" role="group" aria-label={t.trails.filter}>
        {levels.map((value) => (
          <button key={value} type="button" aria-pressed={value === level} onClick={() => update(query, value)}>
            {value === 'all' ? t.trails.all : t.difficulty[value]}
          </button>
        ))}
      </div>
      {results.length ? (
        <div className="trail-grid">{results.map((trail) => <TrailCard key={trail.id} trail={trail} />)}</div>
      ) : (
        <div className="empty" role="status">
          <h2>{t.trails.none}</h2>
          <p>{t.trails.noneHint}</p>
          <button type="button" className="button" onClick={() => update('', 'all')}>{t.trails.reset}</button>
        </div>
      )}
    </div>
  );
}
