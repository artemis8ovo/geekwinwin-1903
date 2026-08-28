import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  showCounter?: boolean;
  maxLength?: number;
  wrapperClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, showCounter, maxLength, wrapperClassName, className, id, value, ...rest },
  ref,
) {
  const inputId = id || `field-${label?.toString().replace(/\s+/g, '-') || Math.random().toString(36).slice(2, 8)}`;
  const length = typeof value === 'string' ? value.length : 0;
  return (
    <div className={clsx('w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="field-label flex items-center justify-between">
          <span>{label}</span>
          {showCounter && (
            <span className="text-ink-3 text-[10px] font-normal normal-case tracking-normal">
              {length}{typeof maxLength === 'number' ? ` / ${maxLength}` : ''}
            </span>
          )}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        value={value}
        maxLength={maxLength}
        rows={4}
        className={clsx(
          'w-full px-4 py-3 rounded-sm bg-surface-2 border border-transparent',
          'text-sm text-ink placeholder:text-ink-mute resize-y',
          'focus:bg-surface focus:border-brand-500 focus:outline-none',
          'transition-all duration-200',
          error && 'border-error bg-error/5',
          className,
        )}
        aria-invalid={!!error}
        {...rest}
      />
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
});
