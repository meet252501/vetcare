type PawProps = {
  className?: string;
  size?: number;
};

export function Paw({ className = '', size = 16 }: PawProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="5.6" cy="10.6" rx="2.15" ry="2.75" />
      <ellipse cx="9.4" cy="6.55" rx="2.2" ry="2.9" />
      <ellipse cx="14.6" cy="6.55" rx="2.2" ry="2.9" />
      <ellipse cx="18.4" cy="10.6" rx="2.15" ry="2.75" />
      <path d="M12 12.15c-3.55 0-6.35 2.5-6.35 5.15 0 2.1 1.55 3.5 3.55 3.5.9 0 1.62-.28 2.2-.74.52.42 1.18.74 2.05.74 2.15 0 3.9-1.5 3.9-3.6 0-2.55-2.55-5.05-5.35-5.05z" />
    </svg>
  );
}

export function PawMark({ className = '', size = 72 }: PawProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="14.4" cy="27.2" rx="6.1" ry="7.6" />
      <ellipse cx="24.8" cy="16.2" rx="6.3" ry="8" />
      <ellipse cx="39.2" cy="16.2" rx="6.3" ry="8" />
      <ellipse cx="49.6" cy="27.2" rx="6.1" ry="7.6" />
      <path d="M32 31.2c-9.4 0-16.8 6.5-16.8 13.5 0 5.5 4.1 9.1 9.3 9.1 2.3 0 4.2-.7 5.7-1.9 1.4 1.1 3.1 1.9 5.4 1.9 5.6 0 10.2-3.9 10.2-9.4 0-6.7-6.7-13.2-13.8-13.2z" />
    </svg>
  );
}
