import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: ReactNode;
  rightAdornment?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, rightAdornment, wrapperClassName, className, id, ...rest },
  ref,
) {
  const inputId = id || `field-${label?.toString() || rest.name || Math.random().toString(36).slice(2, 8)}`;
  return (
    <div className={clsx('w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full h-12 px-4 rounded-sm bg-surface-2 border border-transparent',
            'text-sm text-ink placeholder:text-ink-mute',
            'focus:bg-surface focus:border-brand-500 focus:outline-none',
            'transition-all duration-200',
            error && 'border-error bg-error/5',
            rightAdornment && 'pr-12',
            className,
          )}
          aria-invalid={!!error}
          {...rest}
        />
        {rightAdornment && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 text-xs">
            {rightAdornment}
          </div>
        )}
      </div>
      {error ? (
        <p className="field-error">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
});
