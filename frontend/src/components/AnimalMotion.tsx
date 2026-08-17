import { PawIcon } from "./PawIcon";

/**
 * Animated walking paw prints that fade in one-by-one across the section.
 * Like a cat quietly walking across your page.
 */
export function PawTrail({ count = 6, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-5 py-4 ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="paw-trail-step opacity-0"
        >
          <PawIcon
            size={14}
            className="text-brand/30"
            strokeWidth={1.4}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * A breathing paw that subtly scales up/down — like a sleeping pet.
 * Use as a loading indicator or idle decoration.
 */
export function BreathingPaw({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`animal-breathe inline-flex items-center justify-center ${className}`}>
      <PawIcon size={size} className="text-brand/40" strokeWidth={1.2} />
    </div>
  );
}

/**
 * A purring live indicator — very subtle vibration.
 * Shows that something is actively live/connected.
 */
export function PurringDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-center gap-1.5 ${className}`}>
      <span className="purring inline-block">
        <PawIcon size={10} className="text-brand" strokeWidth={2} />
      </span>
      <span className="text-[11px] font-semibold text-brand">Live</span>
    </span>
  );
}
