import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { PawIcon } from "./PawIcon";

type Variant = "primary" | "outline" | "ghost" | "urgent" | "danger" | "night";

type Shared = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: boolean;
  hoverPaw?: boolean;
  pulseRing?: boolean;
  stamp?: boolean;
  onStampDone?: () => void;
  style?: React.CSSProperties;
};

const base =
  "btn text-base transition-transform active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  outline:
    "bg-transparent text-ink border border-hairline hover:border-brand/30 hover:bg-brand-mist shadow-sm",
  ghost: "bg-transparent text-body hover:text-ink hover:bg-brand-mist",
  urgent: "bg-urgent text-white hover:bg-urgent/90 shadow-[0_12px_30px_rgba(255,117,95,0.24)]",
  danger: "bg-rose text-white hover:bg-rose/90 shadow-[0_12px_30px_rgba(255,117,95,0.24)]",
  night: "bg-night text-white hover:bg-night-surface shadow-[0_12px_30px_rgba(12,44,37,0.24)]",
};

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  children,
  className,
  icon,
  hoverPaw,
  pulseRing,
  stamp,
  onStampDone,
  type = "button",
  disabled,
  ...rest
}: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cx(
        base,
        variants[variant],
        disabled && "opacity-50 pointer-events-none",
        className,
      )}
      {...rest}
    >
      {children}
      {icon && (
        <span className="ml-2 opacity-70">
          <PawIcon size={14} strokeWidth={1.7} />
        </span>
      )}
    </button>
  );
}

export function ButtonLink({
  to,
  variant = "primary",
  children,
  className,
  icon,
  hoverPaw,
  pulseRing,
  stamp,
  onStampDone,
  style,
}: Shared & { to: string }) {
  return (
    <Link
      to={to}
      className={cx(
        base,
        variants[variant],
        className,
      )}
      style={style}
    >
      {children}
      {icon && (
        <span className="ml-2 opacity-70">
          <PawIcon size={14} strokeWidth={1.7} />
        </span>
      )}
    </Link>
  );
}
