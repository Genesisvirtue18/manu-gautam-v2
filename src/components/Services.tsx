import Link from "next/link";
import { services } from "@/lib/site-data";

export default function Services() {
  return (
    <section id="services" className="relative bg-gradient-to-b from-slate-50 to-white py-24">
      <div className="absolute left-0 right-0 top-0 wave-divider rotate-180">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 C320,80 420,0 720,40 C1020,80 1120,0 1440,40 L1440,80 L0,80 Z" className="fill-white" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-secondary">Our expertise</span>
          <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-bold text-slate-900">
            Specialised <span className="text-gradient">orthopaedic care</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">From conservative management to advanced surgery, explore care focused on restoring comfortable, confident movement.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.slug} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10">
              <Link href={`/services/${service.slug}`} className="relative block h-48 overflow-hidden" aria-label={`Learn about ${service.title}`}>
                <img src={service.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-sm font-bold text-white backdrop-blur-sm">{String(index + 1).padStart(2, "0")}</div>
              </Link>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">{service.eyebrow}</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-primary">{service.shortTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{service.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{tag}</span>
                  ))}
                </div>
                <Link href={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
                  Learn more
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-7 py-3.5 text-sm font-bold text-primary shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
            View all treatments
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
