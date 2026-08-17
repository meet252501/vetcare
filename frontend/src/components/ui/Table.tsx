import { MoreHorizontal } from 'lucide-react';
import type { Appointment } from '../../lib/types.ts';
import { AppointmentStatus } from './Badge';
import { Button } from './Button';

export function AppointmentTable({
  rows,
  onOpen,
  onCancel,
  onJoin,
}: {
  rows: Appointment[];
  onOpen?: (row: Appointment) => void;
  onCancel?: (row: Appointment) => void;
  onJoin?: (row: Appointment) => void;
}) {
  return (
    <div className="relative overflow-hidden border border-line bg-card" style={{ borderRadius: '30px 14px 22px 16px' }}>
      <div className="card-paw">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
          <ellipse cx="5.6" cy="10.6" rx="2.15" ry="2.75" />
          <ellipse cx="9.4" cy="6.55" rx="2.2" ry="2.9" />
          <ellipse cx="14.6" cy="6.55" rx="2.2" ry="2.9" />
          <ellipse cx="18.4" cy="10.6" rx="2.15" ry="2.75" />
          <path d="M12 12.15c-3.55 0-6.35 2.5-6.35 5.15 0 2.1 1.55 3.5 3.55 3.5.9 0 1.62-.28 2.2-.74.52.42 1.18.74 2.05.74 2.15 0 3.9-1.5 3.9-3.6 0-2.55-2.55-5.05-5.35-5.05z" />
        </svg>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-line text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
              <th className="px-5 py-3.5 font-semibold">Patient</th>
              <th className="px-3 py-3.5 font-semibold">Reason</th>
              <th className="px-3 py-3.5 font-semibold">Clinician</th>
              <th className="px-3 py-3.5 font-semibold">Time</th>
              <th className="px-3 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold text-right"> </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="row-hover border-b border-line last:border-0">
                <td className="px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onOpen?.(row)}
                    className="flex items-center gap-3 text-left"
                  >
                    <img
                      src={row.photo}
                      alt=""
                      className="h-9 w-9 object-cover"
                      style={{ borderRadius: '12px 6px 10px 7px' }}
                    />
                    <span>
                      <span className="block text-[14.5px] text-ink">{row.petName}</span>
                      <span className="block text-[12.5px] text-ink-faint">{row.species}</span>
                    </span>
                  </button>
                </td>
                <td className="px-3 py-3.5 text-[14px] text-ink-soft">{row.reason}</td>
                <td className="px-3 py-3.5 text-[14px] text-ink-soft">{row.doctor}</td>
                <td className="px-3 py-3.5">
                  <span className="text-[14px] text-ink">{row.time}</span>
                  <span className="ml-2 text-[12px] text-ink-faint">{row.room}</span>
                </td>
                <td className="px-3 py-3.5">
                  <AppointmentStatus status={row.status} activeNow={row.activeNow} />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-1.5">
                    {row.room === 'Video' && row.status === 'scheduled' && (
                      <Button size="sm" variant="soft" cue="paw-dot" onClick={() => onJoin?.(row)}>
                        Join
                      </Button>
                    )}
                    {row.status === 'scheduled' && (
                      <Button size="sm" variant="ghost" onClick={() => onCancel?.(row)}>
                        Cancel
                      </Button>
                    )}
                    <button
                      type="button"
                      className="pill grid h-9 w-9 place-items-center text-ink-faint hover:bg-cream hover:text-ink"
                      aria-label={`More for ${row.petName}`}
                      onClick={() => onOpen?.(row)}
                    >
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
