import { PawMark } from '../icons/Paw';
import { Trail } from '../icons/Trail';

export function PageLoader({ label = 'Settling the rooms' }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-paper/92 backdrop-blur-sm">
      <div className="flex flex-col items-center">
        <div className="breathe text-teal">
          <PawMark size={86} />
        </div>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">{label}</p>
      </div>
    </div>
  );
}

export function TrailListLoader({ rows = 5 }: { rows?: number }) {
  return (
    <div className="card-shell overflow-hidden">
      <div className="card-paw">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
          <ellipse cx="5.6" cy="10.6" rx="2.15" ry="2.75" />
          <ellipse cx="9.4" cy="6.55" rx="2.2" ry="2.9" />
          <ellipse cx="14.6" cy="6.55" rx="2.2" ry="2.9" />
          <ellipse cx="18.4" cy="10.6" rx="2.15" ry="2.75" />
          <path d="M12 12.15c-3.55 0-6.35 2.5-6.35 5.15 0 2.1 1.55 3.5 3.55 3.5.9 0 1.62-.28 2.2-.74.52.42 1.18.74 2.05.74 2.15 0 3.9-1.5 3.9-3.6 0-2.55-2.55-5.05-5.35-5.05z" />
        </svg>
      </div>
      <div className="px-4 pt-5 text-[#c4b49a]">
        <Trail paced />
      </div>
      <div className="px-4 pb-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="foot-row flex items-center gap-3 border-b border-dashed border-line py-3 last:border-0"
            style={{ animationDelay: `${160 + i * 160}ms` }}
          >
            <span
              className="h-9 w-9 shrink-0 bg-cream"
              style={{ borderRadius: '12px 6px 10px 7px' }}
            />
            <span className="h-3 w-28 rounded-full bg-cream" />
            <span className="ml-auto h-3 w-20 rounded-full bg-cream/80" />
            <span className="h-6 w-20 rounded-full bg-cream" />
          </div>
        ))}
      </div>
    </div>
  );
}
