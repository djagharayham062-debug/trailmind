import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface NoticeProps {
  icon: LucideIcon;
  tone?: 'info' | 'warn' | 'danger';
  className?: string;
  children: ReactNode;
}

/** A status message. Announced politely by screen readers when it appears. */
export function Notice({ icon: Icon, tone = 'info', className = '', children }: NoticeProps) {
  return (
    <div className={`notice ${tone} ${className}`} role="status">
      <Icon aria-hidden size={20} />
      <div>{children}</div>
    </div>
  );
}
