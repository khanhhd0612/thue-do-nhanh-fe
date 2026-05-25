import { CircleAlert } from 'lucide-react';

export default function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightElement,
  className = '',
  inputClassName = '',
  id,
  ...inputProps
}) {
  const inputId = id || `input-${label ? label.toLowerCase().replace(/\s+/g, '-') : Math.random().toString(36).slice(2, 8)}`;
  const hasError = Boolean(error);

  return (
    <label className={`block w-full ${className}`} htmlFor={inputId}>
      {label ? <span className="mb-2 block text-sm font-semibold text-ink/80">{label}</span> : null}
      <div
        className={`glass flex min-h-12 items-center gap-3 rounded-[1.4rem] px-4 py-3 transition focus-within:border-mint focus-within:shadow-float ${
          hasError ? 'border border-red-300/80 focus-within:border-red-400' : 'border border-white/50'
        } ${inputProps.disabled ? 'opacity-70' : ''}`}
      >
        {leftIcon ? <span className="shrink-0 text-ink/45">{leftIcon}</span> : null}
        <input
          id={inputId}
          className={`w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/35 disabled:cursor-not-allowed ${inputClassName}`}
          aria-invalid={hasError || undefined}
          aria-describedby={error || helperText ? `${inputId}-feedback` : undefined}
          {...inputProps}
        />
        {rightElement ? <span className="shrink-0">{rightElement}</span> : null}
        {hasError ? <CircleAlert className="h-5 w-5 shrink-0 text-red-500" /> : null}
      </div>
      {error ? (
        <p id={`${inputId}-feedback`} className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-feedback`} className="mt-2 text-xs text-ink/55">
          {helperText}
        </p>
      ) : null}
    </label>
  );
}
