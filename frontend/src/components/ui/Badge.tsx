import type { ReactNode } from 'react';
import { Paw } from '../icons/Paw';
import type { StatusTone } from '../../lib/types.ts';

type BadgeProps = {
  tone?: StatusTone;
  children: ReactNode;
  className?: string;
};

const tones: Record<StatusTone, string> = {
  live: 'bg-teal-mist text-teal-deep',
  urgent: 'bg-amber-mist text-amber-deep',
  completed: 'bg-teal-mist text-teal-deep',
  scheduled: 'bg-cream text-ink-soft',
  cancelled: 'bg-rose-mist text-rose-deep',
  neutral: 'bg-cream text-ink-soft',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  const live = tone === 'live';
  const urgent = tone === 'urgent';

  return (
    <span
      className={`pill inline-flex items-center gap-1.5 h-7 px-2.5 text-[11.5px] font-semibold tracking-[0.04em] uppercase ${tones[tone]} ${className}`}
    >
      {live && (
        <span className="paw-cue text-teal">
          <Paw size={10} />
          <span className="paw-ping" />
        </span>
      )}
      {urgent && (
        <span className="heartbeat text-amber">
          <Paw size={10} />
        </span>
      )}
      {children}
    </span>
  );
}

export function AppointmentStatus({
  status,
  activeNow,
}: {
  status: 'completed' | 'in-progress' | 'scheduled' | 'cancelled';
  activeNow?: boolean;
}) {
  if (status === 'completed') return <Badge tone="completed">Completed</Badge>;
  if (status === 'cancelled') return <Badge tone="cancelled">Cancelled</Badge>;
  if (status === 'scheduled') return <Badge tone="scheduled">Scheduled</Badge>;
  return <Badge tone={activeNow ? 'urgent' : 'neutral'}>{activeNow ? 'In room' : 'In progress'}</Badge>;
}
