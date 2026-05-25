const variants = {
  text: 'h-4 rounded-full',
  circle: 'rounded-full aspect-square',
  rectangle: 'rounded-[1.4rem]',
  'product-card': 'rounded-[2rem] h-80',
  profile: 'rounded-[1.75rem] h-24',
};

export default function Skeleton({ variant = 'rectangle', className = '', style, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-white/45 ${variants[variant] || variants.rectangle} before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.4s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/70 before:to-transparent ${className}`}
      style={style}
      {...props}
    />
  );
}
