import type { ReactNode } from "react";
import { PawDot } from "./PawIcon";

export function HealthyChip() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-tint px-2.5 py-1 text-[11px] font-semibold tracking-tight text-brand">
      Healthy
    </span>
  );
}

export function AttentionChip() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-urgent/25 bg-urgent-tint px-2.5 py-1 text-[11px] font-semibold tracking-tight text-amber-800">
      <span className="heartbeat-pulse inline-flex h-1.5 w-1.5 rounded-full bg-urgent" />
      Needs attention
    </span>
  );
}

export function LiveChip({ label = "Live now" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-mist px-2.5 py-1 text-[11px] font-semibold tracking-tight text-brand">
      <PawDot size={10} />
      {label}
    </span>
  );
}

export function Tag({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: "teal" | "rose" | "ink";
}) {
  const map = {
    teal: "bg-brand-tint text-brand",
    rose: "bg-rose-tint text-rose",
    ink: "bg-canvas text-body border border-hairline",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${map[tone]}`}>
      {children}
    </span>
  );
}
