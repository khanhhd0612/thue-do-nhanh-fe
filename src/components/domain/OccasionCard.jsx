export default function OccasionCard({ occasion, size = 'md' }) {
  if (!occasion) return null;

  const heights = {
    sm: 'h-40',
    md: 'h-56',
    lg: 'h-72',
  };

  return (
    <article className={`group relative overflow-hidden rounded-[2rem] shadow-card ${heights[size] || heights.md}`}>
      <img
        src={occasion.image}
        alt={occasion.title}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="text-2xl font-black tracking-[-0.05em] text-white">{occasion.title}</h3>
      </div>
    </article>
  );
}
