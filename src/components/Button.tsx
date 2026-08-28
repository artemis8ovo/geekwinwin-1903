import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

type Variant = 'primary' | 'secondary' | 'brand' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const VARIANT: Record<Variant, string> = {
  primary:   'bg-ink text-bg hover:bg-ink/85',
  secondary: 'bg-transparent border border-ink/15 text-ink hover:bg-ink hover:text-bg',
  brand:     'bg-brand-500 text-white hover:bg-brand-400 active:bg-brand-600 shadow-sm hover:shadow-brand',
  ghost:     'bg-transparent text-ink hover:bg-ink/5',
};

const SIZE: Record<Size, string> = {
  sm: 'h-10 px-5 text-xs',
  md: 'h-12 px-7 text-sm',
  lg: 'h-14 px-8 text-sm font-semibold',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    children,
    disabled,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-full font-medium',
        'transition-all duration-200 ease-out-soft',
        'disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap',
        'active:scale-[0.98]',
        VARIANT[variant],
        SIZE[size],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>处理中…</span>
        </>
      ) : (
        <>
          {leftIcon}
          <span>{children}</span>
          {rightIcon}
        </>
      )}
    </button>
  );
});
