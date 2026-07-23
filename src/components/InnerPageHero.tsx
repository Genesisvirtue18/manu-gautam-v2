import Link from "next/link";

type InnerPageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export default function InnerPageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumbs = [],
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-secondary/8 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #0a6e8a 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          {breadcrumbs.map((item) => (
            <span key={`${item.label}-${item.href ?? "current"}`} className="flex items-center gap-2">
              <svg className="h-3.5 w-3.5 text-slate-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L10.94 10 7.23 6.29a.75.75 0 111.06-1.06l4.24 4.24a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.08 0z" clipRule="evenodd" />
              </svg>
              {item.href ? (
                <Link href={item.href} className="transition-colors hover:text-primary">{item.label}</Link>
              ) : (
                <span className="font-medium text-primary">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`grid items-center gap-10 ${image ? "lg:grid-cols-[1.05fr_.95fr]" : "max-w-4xl"}`}>
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              {eyebrow}
            </div>
            <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.05] tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl">
                Book a consultation
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="tel:+919769761602" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition-all hover:border-primary/30 hover:text-primary">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25A2.25 2.25 0 0021.75 19.5v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102A1.125 1.125 0 005.872 2.25H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Call clinic
              </a>
            </div>
          </div>

          {image && (
            <div className="relative mx-auto w-full max-w-xl lg:mr-0">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/15 to-secondary/15" />
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-primary/10">
                <img src={image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/20 to-transparent" />
              </div>
              <div className="glass absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl p-4 shadow-xl sm:left-8 sm:right-auto">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Personalised care</p>
                  <p className="text-xs text-slate-500">Clear advice at every step</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
