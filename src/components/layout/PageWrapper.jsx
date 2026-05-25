export default function PageWrapper({ children, className = '', showBackgroundOrbs = true }) {
  return (
    <div className={`relative ${className}`}>
      {showBackgroundOrbs ? (
        <>
          <div className="background-orb pointer-events-none absolute left-[-80px] top-[-30px] h-56 w-56 rounded-full bg-mint/55 blur-3xl" />
          <div className="background-orb pointer-events-none absolute right-[-90px] top-[12%] h-64 w-64 rounded-full bg-white/90 blur-3xl" />
          <div className="background-orb pointer-events-none absolute bottom-[-100px] left-[12%] h-72 w-72 rounded-full bg-mint/25 blur-3xl" />
        </>
      ) : null}
      <div className="relative mx-auto w-full max-w-[1440px] px-3 py-4 sm:px-4 lg:px-6">{children}</div>
    </div>
  );
}
