import type { Difficulty as Level } from '../data/trails';
import { useI18n } from '../i18n';

const blazes: Record<Level, number> = { easy: 1, moderate: 2, hard: 3 };

/** Shown as painted trail blazes, so the level doesn't rely on colour. */
export function Difficulty({ level }: { level: Level }) {
  const { t } = useI18n();
  return (
    <span className="difficulty">
      <span className="blazes" aria-hidden>
        {[1, 2, 3].map((n) => <i key={n} className={n <= blazes[level] ? 'on' : ''} />)}
      </span>
      {t.difficulty[level]}
    </span>
  );
}
