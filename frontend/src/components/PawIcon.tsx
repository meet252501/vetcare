type PawIconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
};

/** Single-line paw-print: 4 toes + 1 pad. */
export function PawIcon({ size = 20, className = "", strokeWidth = 1.6, style }: PawIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="16.4" rx="4.4" ry="3.35" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="5.7" cy="10.1" rx="1.95" ry="2.35" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="9.55" cy="6.35" rx="1.95" ry="2.35" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="14.45" cy="6.35" rx="1.95" ry="2.35" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="18.3" cy="10.1" rx="1.95" ry="2.35" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function PawDot({ size = 12, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <span
        className="paw-dot-ping absolute inset-0 rounded-full bg-brand/40"
        style={{ width: size, height: size }}
      />
      <PawIcon size={size} className="relative text-brand" strokeWidth={1.8} />
    </span>
  );
}

export function PawWatermark({ className = "" }: { className?: string }) {
  return (
    <PawIcon
      size={120}
      strokeWidth={1.1}
      className={`pointer-events-none absolute text-brand/[0.06] ${className}`}
    />
  );
}
