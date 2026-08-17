type EkgLineProps = {
  className?: string;
  color?: string;
};

export function EkgLine({ className = "", color = "#0F766E" }: EkgLineProps) {
  return (
    <svg
      viewBox="0 0 160 28"
      fill="none"
      className={`w-full h-7 ${className}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 16 H22 L28 16 L34 6 L42 24 L50 4 L56 16 H86 L92 11 L98 16 H160"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
