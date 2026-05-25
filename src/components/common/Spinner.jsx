const sizes = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

const variants = {
  dark: 'border-ink/20 border-t-ink',
  light: 'border-white/35 border-t-white',
  mint: 'border-mint/35 border-t-mint',
};

export default function Spinner({ size = 'md', variant = 'dark', className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-2 ${sizes[size] || sizes.md} ${variants[variant] || variants.dark} ${className}`}
      {...props}
    />
  );
}
