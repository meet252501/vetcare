type TrailProps = {
  className?: string;
  paced?: boolean;
};

const prints = [
  { x: 46, y: 22, r: -28, delay: '0ms' },
  { x: 132, y: 10, r: 18, delay: '140ms' },
  { x: 218, y: 24, r: -16, delay: '280ms' },
  { x: 304, y: 9, r: 22, delay: '420ms' },
  { x: 392, y: 23, r: -20, delay: '560ms' },
  { x: 478, y: 10, r: 14, delay: '700ms' },
  { x: 566, y: 24, r: -18, delay: '840ms' },
  { x: 652, y: 11, r: 20, delay: '980ms' },
  { x: 738, y: 22, r: -12, delay: '1120ms' },
];

function MiniPaw({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="-5.1" cy="-1.2" rx="1.35" ry="1.75" />
      <ellipse cx="-1.7" cy="-4.15" rx="1.4" ry="1.85" />
      <ellipse cx="1.7" cy="-4.15" rx="1.4" ry="1.85" />
      <ellipse cx="5.1" cy="-1.2" rx="1.35" ry="1.75" />
      <path d="M0 0.15c-2.35 0-4.15 1.55-4.15 3.2 0 1.3 1 2.15 2.25 2.15.55 0 1.02-.16 1.38-.44.34.26.76.44 1.32.44 1.38 0 2.5-.92 2.5-2.2C3.3 1.7 1.65.15 0 .15z" />
    </g>
  );
}

export function Trail({ className = '', paced = false }: TrailProps) {
  return (
    <svg
      viewBox="0 0 800 40"
      fill="none"
      aria-hidden="true"
      className={`trail-svg ${className}`}
      preserveAspectRatio="none"
    >
      <path
        className="trail-path"
        d="M8 28 C 80 28 90 10 160 10 S 240 28 320 28 S 400 10 480 10 S 560 28 640 28 S 720 10 792 10"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      <g className="trail-prints" fill="currentColor">
        {prints.map((p) => (
          <g
            key={`${p.x}-${p.y}`}
            className={paced ? 'trail-print' : undefined}
            style={paced ? { animationDelay: p.delay } : undefined}
          >
            <MiniPaw x={p.x} y={p.y} r={p.r} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function SectionRule({ label }: { label?: string }) {
  return (
    <div className="section-rule" aria-hidden={label ? undefined : true}>
      <Trail />
      {label ? <span className="section-rule-label">{label}</span> : null}
    </div>
  );
}
