export default function Divider({ label, orientation = 'horizontal', className = '' }) {
  if (orientation === 'vertical') {
    return <div aria-hidden="true" className={`h-full w-px bg-ink/10 ${className}`} />;
  }

  return (
    <div className={`flex w-full items-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-ink/10" />
      {label ? <span className="text-xs font-medium uppercase tracking-[0.24em] text-ink/45">{label}</span> : null}
      <div className="h-px flex-1 bg-ink/10" />
    </div>
  );
}
