import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(167,243,208,0.45)_0%,rgba(255,255,255,0.92)_55%,rgba(238,250,245,1)_100%)] px-4 py-6 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
        <section className="glass relative overflow-hidden rounded-[2.5rem] p-6 shadow-card sm:p-10 lg:p-12">
          <div className="background-orb absolute left-[-50px] top-[-40px] h-56 w-56 rounded-full bg-mint/45 blur-3xl" />
          <div className="background-orb absolute bottom-[-70px] right-[-60px] h-64 w-64 rounded-full bg-white/80 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between gap-10">
            <div>
              <div className="inline-flex rounded-full bg-white/55 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-ink/55">
                SoftRent
              </div>
              <h1 className="mt-6 max-w-xl text-4xl font-black tracking-[-0.06em] sm:text-5xl">
                Trải nghiệm thuê trang phục mềm mại, hiện đại và tinh tế.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink/65">
                Khu vực dành cho đăng nhập/đăng ký sau này, với bố cục chia đôi phù hợp desktop và mobile.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/45 bg-white/35 p-5">
              <p className="text-sm font-semibold">Visual placeholder</p>
              <p className="mt-2 text-sm leading-7 text-ink/65">
                Có thể bổ sung hero visual, testimonial hoặc preview trang phục trong bước sau.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <div className="glass w-full rounded-[2.25rem] p-5 shadow-float sm:p-8 lg:p-10">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}
