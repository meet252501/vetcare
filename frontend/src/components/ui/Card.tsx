import type { ReactNode } from 'react';
import { Calendar, Clock, MapPin, Stethoscope, Weight } from 'lucide-react';
import { Paw } from '../icons/Paw';
import type { Appointment, Doctor, Pet, Stat } from '../../lib/types.ts';
import { AppointmentStatus, Badge } from './Badge';
import { Button } from './Button';

function Watermark() {
  return (
    <span className="card-paw">
      <Paw size={28} />
    </span>
  );
}

export function CardFrame({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const classes = `card-shell perk-up text-left w-full ${className}`;
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        <Watermark />
        {children}
      </button>
    );
  }
  return (
    <article className={classes}>
      <Watermark />
      {children}
    </article>
  );
}

export function PetCard({
  pet,
  onOpen,
  compact = false,
}: {
  pet: Pet;
  onOpen?: (pet: Pet) => void;
  compact?: boolean;
}) {
  return (
    <CardFrame onClick={onOpen ? () => onOpen(pet) : undefined} className="p-4">
      <div className="flex gap-3.5">
        <img
          src={pet.photo}
          alt=""
          className="h-[72px] w-[72px] object-cover shrink-0"
          style={{ borderRadius: '22px 10px 16px 12px' }}
        />
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-[22px] leading-none tracking-[-0.03em]">{pet.name}</p>
              <p className="mt-1.5 text-[13px] text-ink-soft">
                {pet.breed} · {pet.age}
              </p>
            </div>
            <Badge tone={pet.status === 'urgent' ? 'urgent' : pet.status === 'live' ? 'live' : 'neutral'}>
              {pet.status === 'urgent' ? 'In room' : pet.status === 'live' ? 'On site' : pet.species}
            </Badge>
          </div>
          {!compact && (
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-ink-faint">
              <span className="inline-flex items-center gap-1">
                <Weight size={12} /> {pet.weight}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} /> {pet.nextVisit}
              </span>
            </div>
          )}
        </div>
      </div>
      {!compact && (
        <p className="mt-3.5 text-[13.5px] leading-relaxed text-ink-soft line-clamp-2">{pet.story}</p>
      )}
    </CardFrame>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <CardFrame className="p-4">
      <div className="flex gap-3.5">
        <img
          src={doctor.photo}
          alt=""
          className="h-[72px] w-[72px] object-cover object-top shrink-0"
          style={{ borderRadius: '22px 10px 16px 12px' }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-[20px] leading-none tracking-[-0.03em]">{doctor.name}</p>
              <p className="mt-1.5 text-[13px] text-ink-soft">{doctor.focus}</p>
            </div>
            <Badge tone={doctor.live ? 'live' : 'neutral'}>{doctor.live ? 'On floor' : 'Off floor'}</Badge>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-ink-faint">
            <span className="inline-flex items-center gap-1">
              <Stethoscope size={12} /> {doctor.years}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} /> {doctor.nextOpen}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <p className="text-[12.5px] text-ink-faint">
          <span className="font-semibold text-ink">{doctor.caseload}</span> on today’s list
        </p>
        <Button size="sm" variant="soft">
          Book
        </Button>
      </div>
    </CardFrame>
  );
}

export function AppointmentCard({
  appointment,
  onCancel,
  onJoin,
}: {
  appointment: Appointment;
  onCancel?: (appointment: Appointment) => void;
  onJoin?: (appointment: Appointment) => void;
}) {
  return (
    <CardFrame className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
            {appointment.time} · {appointment.room}
          </p>
          <p className="mt-1.5 font-display text-[22px] leading-none tracking-[-0.03em]">{appointment.petName}</p>
          <p className="mt-1.5 text-[13px] text-ink-soft">{appointment.reason}</p>
        </div>
        <AppointmentStatus status={appointment.status} activeNow={appointment.activeNow} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={appointment.photo}
            alt=""
            className="h-8 w-8 object-cover"
            style={{ borderRadius: '12px 6px 9px 7px' }}
          />
          <div className="min-w-0">
            <p className="truncate text-[13px] text-ink">{appointment.doctor}</p>
            <p className="flex items-center gap-1 text-[12px] text-ink-faint">
              <MapPin size={11} /> {appointment.room} room
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          {appointment.room === 'Video' && appointment.status === 'scheduled' && (
            <Button size="sm" cue="paw-dot" onClick={() => onJoin?.(appointment)}>
              Join
            </Button>
          )}
          {appointment.status === 'scheduled' && (
            <Button size="sm" variant="ghost" onClick={() => onCancel?.(appointment)}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </CardFrame>
  );
}

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <CardFrame className="p-4 min-h-[132px] flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">{stat.label}</p>
        {stat.cue === 'live' && (
          <span className="paw-cue text-teal">
            <Paw size={12} />
            <span className="paw-ping" />
          </span>
        )}
        {stat.cue === 'urgent' && (
          <span className="heartbeat text-amber">
            <Paw size={12} />
          </span>
        )}
      </div>
      <div>
        <p className="font-display text-[40px] leading-none tracking-[-0.04em]">{stat.value}</p>
        <p className="mt-2 text-[13px] text-ink-soft">{stat.hint}</p>
      </div>
    </CardFrame>
  );
}
