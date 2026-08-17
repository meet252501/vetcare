import { PawIcon } from "./PawIcon";

export function FootprintDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 border-t border-dashed border-hairline" />
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="paw-trail-step" style={{ animationDelay: `${i * 0.45}s` }}>
          <PawIcon
            size={11}
            className={i % 2 === 0 ? "text-brand/40" : "text-brand/25"}
            strokeWidth={1.5}
          />
        </span>
      ))}
      <div className="h-px flex-1 border-t border-dashed border-hairline" />
    </div>
  );
}

