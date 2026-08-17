import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Paw, PawMark } from '../icons/Paw';
import type { Appointment, Pet } from '../../lib/types';
import { Badge } from './Badge';
import { Button } from './Button';

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const labelId = useId();
  useEscape(open, onClose);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-40 flex items-end justify-center p-3 sm:items-center sm:p-6">
      <button type="button" className="modal-veil absolute inset-0" aria-label="Close dialog" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        className={`modal-panel relative z-10 w-full border border-line bg-card shadow-[var(--shadow-soft)] ${wide ? 'max-w-[720px]' : 'max-w-[460px]'}`}
      >
        <div className="card-paw">
          <Paw size={28} />
        </div>
        <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
          <div>
            {eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">{eyebrow}</p>
            )}
            <h2 id={labelId} className="mt-1 font-display text-[28px] leading-none tracking-[-0.03em]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="perk-up pill grid h-9 w-9 place-items-center text-ink-faint hover:bg-cream hover:text-ink"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className="px-6 pb-6 pt-3">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function ConfirmModal({
  open,
  appointment,
  onClose,
  onConfirm,
}: {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} eyebrow="Hold a moment" title="Cancel this appointment?">
      <p className="text-[15px] leading-relaxed text-ink-soft">
        {appointment
          ? `${appointment.petName}’s ${appointment.reason.toLowerCase()} at ${appointment.time} will leave the board. The guardian will get a quiet note — no alarm, no chase.`
          : 'This visit will leave the board.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Keep it
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Cancel visit
        </Button>
      </div>
    </Modal>
  );
}

export function PetDetailsModal({
  open,
  pet,
  onClose,
}: {
  open: boolean;
  pet: Pet | null;
  onClose: () => void;
}) {
  if (!pet) return (
    <Modal open={open} onClose={onClose} title="Patient">
      <p className="text-ink-soft">No patient selected.</p>
    </Modal>
  );

  return (
    <Modal open={open} onClose={onClose} eyebrow="Health story" title={pet.name} wide>
      <div className="grid gap-5 sm:grid-cols-[220px_1fr]">
        <img
          src={pet.photo}
          alt=""
          className="h-56 w-full object-cover sm:h-full"
          style={{ borderRadius: '24px 12px 18px 14px' }}
        />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={pet.status === 'urgent' ? 'urgent' : pet.status === 'live' ? 'live' : 'neutral'}>
              {pet.breed}
            </Badge>
            <span className="text-[13px] text-ink-faint">
              {pet.age} · {pet.weight} · {pet.guardian}
            </span>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{pet.story}</p>
          <ul className="mt-5 space-y-2">
            {pet.notes.map((note: string) => (
              <li key={note} className="flex items-start gap-2 text-[13.5px] text-ink">
                <span className="mt-0.5 text-teal">
                  <Paw size={12} />
                </span>
                {note}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[12.5px] text-ink-faint">Next: {pet.nextVisit}</p>
        </div>
      </div>
    </Modal>
  );
}

export function VideoJoinModal({
  open,
  appointment,
  onClose,
  onJoin,
}: {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onJoin: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} eyebrow="Video room" title="Ready when you are" wide>
      <div className="grid gap-5 sm:grid-cols-[1.2fr_0.8fr]">
        <div
          className="relative overflow-hidden bg-ink"
          style={{ borderRadius: '24px 12px 18px 14px', minHeight: 240 }}
        >
          <img
            src="/images/clinic/exam.jpg"
            alt=""
            className="h-64 w-full object-cover opacity-80 sm:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <p className="absolute bottom-3 left-4 text-[13px] text-paper/90">Camera preview · Willow booth</p>
        </div>
        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="text-[15px] leading-relaxed text-ink-soft">
              {appointment
                ? `${appointment.petName} is in the video lobby for ${appointment.reason.toLowerCase()}. Mic check is quiet and even.`
                : 'Mic check is quiet and even.'}
            </p>
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">Mic check</p>
              <div className="mt-2 flex h-10 items-end gap-1">
                {Array.from({ length: 14 }).map((_, i) => (
                  <span
                    key={i}
                    className="mic-bar w-1.5 rounded-full bg-teal"
                    style={{ animationDelay: `${i * 70}ms`, height: `${20 + ((i * 17) % 70)}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onJoin}
            className="join-pulse perk-up pill inline-flex h-[52px] items-center justify-center gap-2 bg-teal px-8 text-[16px] font-medium text-paper"
          >
            <span className="paw-cue">
              <Paw size={14} />
              <span className="paw-ping" />
            </span>
            Join
          </button>
        </div>
      </div>
    </Modal>
  );
}

export function SuccessModal({
  open,
  onClose,
  title,
  body,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  body: string;
}) {
  return (
    <Modal open={open} onClose={onClose} eyebrow="Settled" title={title}>
      <div className="flex flex-col items-center py-2 text-center">
        <span className="grid h-20 w-20 place-items-center text-teal" style={{ borderRadius: '28px 12px 20px 14px', background: '#d7ebe6' }}>
          {open && (
            <span className="paw-stamp">
              <PawMark size={44} />
            </span>
          )}
        </span>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{body}</p>
        <div className="mt-6">
          <Button onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
