import { Link } from 'react-router-dom';

export function EmptyState({ title, to, action }: { title: string; to: string; action: string }) {
  return (
    <div className="empty page">
      <h1>{title}</h1>
      <Link className="button" to={to}>{action}</Link>
    </div>
  );
}
