import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Paw } from '../icons/Paw';

type Variant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'urgent' | 'danger';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  cue?: 'none' | 'paw-dot' | 'heartbeat' | 'paw-stamp';
  children: ReactNode;
};

const variants: Record<Variant, string> = {
  primary:
    'bg-teal text-paper hover:bg-teal-deep shadow-[0_8px_18px_-12px_rgb(14_83_73/0.7)]',
  secondary:
    'bg-card text-ink border border-line-strong hover:border-teal hover:text-teal-deep',
  ghost: 'bg-transparent text-ink-soft hover:text-ink hover:bg-cream',
  soft: 'bg-teal-mist text-teal-deep hover:bg-[#c6e0d9]',
  urgent: 'bg-amber text-paper hover:bg-amber-deep shadow-[0_8px_18px_-12px_rgb(141_91_22/0.55)]',
  danger: 'bg-rose-mist text-rose-deep hover:bg-[#e8cbc9]',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-[14.5px] gap-2',
  lg: 'h-[52px] px-7 text-[16px] gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  cue = 'none',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`perk-up pill inline-flex items-center justify-center font-medium tracking-[-0.01em] disabled:opacity-45 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {cue === 'paw-dot' && (
        <span className="paw-cue text-current">
          <Paw size={size === 'sm' ? 11 : 13} />
          <span className="paw-ping" />
        </span>
      )}
      {cue === 'heartbeat' && (
        <span className="heartbeat text-current">
          <Paw size={size === 'sm' ? 11 : 13} />
        </span>
      )}
      {cue === 'paw-stamp' && (
        <span className="paw-stamp text-current">
          <Paw size={size === 'sm' ? 11 : 13} />
        </span>
      )}
      {children}
    </button>
  );
}
