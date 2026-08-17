import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

type Common = {
  label: string;
  hint?: string;
  error?: string;
  id: string;
};

export function Field({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`} htmlFor={id}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">{label}</span>
      <input
        id={id}
        className={`field-shell h-11 px-3.5 ${error ? 'is-error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${id}-error`} className="text-[12.5px] text-rose-deep">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-hint`} className="text-[12.5px] text-ink-faint">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function SelectField({
  label,
  hint,
  error,
  id,
  className = '',
  children,
  ...props
}: Common & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`} htmlFor={id}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">{label}</span>
      <select
        id={id}
        className={`field-shell h-11 px-3.5 pr-9 ${error ? 'is-error' : ''}`}
        aria-invalid={Boolean(error)}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <span className="text-[12.5px] text-rose-deep">{error}</span>
      ) : hint ? (
        <span className="text-[12.5px] text-ink-faint">{hint}</span>
      ) : null}
    </label>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`} htmlFor={id}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">{label}</span>
      <textarea
        id={id}
        className={`field-shell min-h-28 px-3.5 py-3 resize-y ${error ? 'is-error' : ''}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? (
        <span className="text-[12.5px] text-rose-deep">{error}</span>
      ) : hint ? (
        <span className="text-[12.5px] text-ink-faint">{hint}</span>
      ) : null}
    </label>
  );
}
