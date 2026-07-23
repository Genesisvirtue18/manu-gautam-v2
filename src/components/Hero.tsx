import Link from "next/link";
import doctor from "../assests/doctor-hero.webp";
const stats = [
  { value: "18+", label: "Years Experience" },
  { value: "10K+", label: "Patients Treated" },
  { value: "5000+", label: "Surgeries Done" },
  { value: "98%", label: "Success Rate" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-28 sm:pt-32">
      <div className="absolute -right-24 top-16 -z-10 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
      <div className="absolute -left-32 bottom-24 -z-10 h-96 w-96 rounded-full bg-secondary/8 blur-3xl" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #0a6e8a 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-14 lg:min-h-[580px] lg:grid-cols-[1.08fr_.92fr] lg:gap-16 xl:gap-20">
          <div className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold text-primary sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" />
              Orthopaedic care in Ghaziabad &amp; Noida
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-heading)] text-[clamp(2.65rem,5.2vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-slate-900">
              Restoring <span className="text-gradient">mobility.</span>
              <br />
              Rebuilding <span className="text-gradient">lives.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
              Dr. Manu Gautam brings 18+ years of experience to joint replacement,
              arthroscopy, sports injury and fracture care—with clear advice and a
              treatment plan shaped around you.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/35 sm:text-base"
              >
                Book consultation
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-primary/30 hover:text-primary sm:text-base"
              >
                Explore treatments
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
              <div className="flex -space-x-2" aria-hidden="true">
                {["RK", "PS", "AV", "SD"].map((initials) => (
                  <span key={initials} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary/15 to-secondary/20 text-[9px] font-bold text-primary">
                    {initials}
                  </span>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5" aria-label="Five star patient rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1 text-xs text-slate-500">Trusted by patients across Ghaziabad</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] px-3 sm:px-7 lg:mx-0 lg:ml-auto lg:max-w-[500px] lg:px-0">
            <div className="absolute inset-3 rounded-[2rem] bg-gradient-to-br from-primary/20 to-secondary/20 blur-sm sm:inset-6 lg:-inset-3" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-100 shadow-2xl shadow-primary/15">
              <img
                src={doctor.src}
                alt="Dr. Manu Gautam, orthopaedic surgeon"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/25 via-transparent to-transparent" />
            </div>

            <div className="glass absolute -bottom-5 left-0 flex items-center gap-3 rounded-2xl p-3.5 shadow-xl sm:left-1 lg:-left-10 lg:p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-primary text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-bold text-slate-900">DNB qualified</span>
                <span className="block text-xs text-slate-500">Orthopaedic surgery</span>
              </span>
            </div>

            <div className="glass absolute right-0 top-5 flex items-center gap-2 rounded-2xl p-3 shadow-xl sm:right-1 lg:-right-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-lg" aria-hidden="true">★</span>
              <span>
                <span className="block text-sm font-bold text-slate-900">18+ years</span>
                <span className="block text-[10px] text-slate-500">Clinical experience</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-xl shadow-primary/5 backdrop-blur-xl md:mt-14 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-4 py-5 text-center sm:px-6 sm:py-6 ${index % 2 === 0 ? "border-r border-slate-100" : ""} ${index < 2 ? "border-b border-slate-100 md:border-b-0" : ""} ${index === 1 ? "md:border-r" : ""} ${index === 2 ? "md:border-r" : ""}`}
            >
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-gradient sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="wave-divider absolute bottom-0 left-0 right-0 -z-0">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,24 C320,48 420,0 720,24 C1020,48 1120,0 1440,24 L1440,48 L0,48 Z" className="fill-white" />
        </svg>
      </div>
    </section>
  );
}
