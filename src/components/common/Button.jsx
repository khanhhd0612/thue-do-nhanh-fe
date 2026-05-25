import Spinner from './Spinner';

const variants = {
  primary: 'bg-ink text-white border-transparent shadow-card hover:bg-ink/95',
  secondary: 'bg-white/70 text-ink border-white/60 shadow-glass hover:bg-white/85',
  glass: 'glass text-ink border-white/55 hover:bg-white/50',
  mint: 'bg-mint text-ink border-transparent shadow-card hover:bg-mint/90',
  ghost: 'bg-transparent text-ink border-transparent hover:bg-white/45',
  danger: 'bg-red-500 text-white border-transparent shadow-card hover:bg-red-600',
};

const sizes = {
  sm: 'h-10 px-4 text-sm gap-2',
  md: 'h-12 px-5 text-sm gap-2.5',
  lg: 'h-14 px-6 text-base gap-3',
  icon: 'h-12 w-12 p-0 justify-center',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`interactive-btn inline-flex items-center justify-center rounded-full border font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-soft disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:scale-100 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? <Spinner size={size === 'lg' ? 'lg' : 'sm'} variant={variant === 'primary' || variant === 'danger' ? 'light' : 'dark'} /> : leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      {size !== 'icon' ? <span className="truncate">{children}</span> : children}
      {!loading && rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </button>
  );
}
