import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { Paw } from '../icons/Paw';
import type { ToastItem, ToastKind } from '../../lib/types.ts';

type ToastContextValue = {
  push: (toast: Omit<ToastItem, 'id'>) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToasts() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToasts must be used inside ToastProvider');
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const item = { ...toast, id };
    setToasts((prev) => [...prev, item].slice(-3));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, toast.duration);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[min(100%-2rem,360px)] flex-col gap-2.5">
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

const kindStyles: Record<ToastKind, string> = {
  success: 'text-teal-deep',
  warning: 'text-amber-deep',
  error: 'text-amber-deep',
};

function ToastCard({ toast }: { toast: ToastItem }) {
  const urgent = toast.kind !== 'success';
  return (
    <div className="toast-enter pointer-events-auto overflow-hidden border border-line bg-card shadow-[var(--shadow-soft)]" style={{ borderRadius: '22px 12px 16px 12px' }}>
      <div className="flex gap-3 px-3.5 py-3">
        <span className={`mt-0.5 ${kindStyles[toast.kind]}`}>
          {urgent ? (
            <span className="heartbeat">
              <Paw size={16} />
            </span>
          ) : (
            <span className="paw-cue">
              <Paw size={16} />
              <span className="paw-ping" />
            </span>
          )}
        </span>
        <div className="min-w-0">
          <p className="text-[14.5px] font-medium tracking-[-0.01em]">{toast.title}</p>
          <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">{toast.body}</p>
        </div>
      </div>
      <div className="h-[2px] bg-line">
        <div
          className={`toast-bar h-full ${urgent ? 'bg-amber' : 'bg-teal'}`}
          style={{ animationDuration: `${toast.duration}ms` }}
        />
      </div>
    </div>
  );
}
