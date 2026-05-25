export default function SectionHeader({ eyebrow, title, description, action, centered = false }) {
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : ''}`}>
      {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.28em] text-ink/45">{eyebrow}</p> : null}
      {title ? <h2 className="mt-2 text-2xl font-black tracking-[-0.05em] sm:text-3xl">{title}</h2> : null}
      {description ? <p className="mt-3 text-sm leading-7 text-ink/65">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
