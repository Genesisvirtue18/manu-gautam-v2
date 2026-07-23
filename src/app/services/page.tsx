import type { Metadata } from "next";
import Link from "next/link";
import InnerPageHero from "@/components/InnerPageHero";
import PageCTA from "@/components/PageCTA";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Orthopaedic Treatments | Dr. Manu Gautam",
  description:
    "Explore joint replacement, arthroscopy, sports injury, spine, fracture and robotic knee replacement services in Ghaziabad.",
};

export default function ServicesPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="Complete orthopaedic care"
        title="The right care for every stage of movement"
        description="From an early diagnosis and conservative treatment to complex surgery and rehabilitation, explore focused care designed around your condition and goals."
        breadcrumbs={[{ label: "Treatments" }]}
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.slug} className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/8">
                <Link href={`/services/${service.slug}`} className="relative block h-56 overflow-hidden" aria-label={`Learn about ${service.title}`}>
                  <img src={service.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/5 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">Treatment {String(index + 1).padStart(2, "0")}</span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">{service.eyebrow}</p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-primary">{service.shortTitle}</h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">{tag}</span>)}
                  </div>
                  <Link href={`/services/${service.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                    Explore treatment
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 text-center md:grid-cols-3 md:text-left">
            {[{ n: "01", t: "Assessment", d: "A focused history, examination and review of relevant imaging." }, { n: "02", t: "Shared plan", d: "Clear options, expected benefits and limitations discussed with you." }, { n: "03", t: "Guided recovery", d: "Follow-up and rehabilitation milestones aligned to your treatment." }].map((step) => (
              <div key={step.n} className="rounded-2xl bg-white p-7 shadow-sm">
                <span className="text-sm font-bold text-secondary">{step.n}</span><h3 className="mt-3 text-xl font-bold text-slate-900">{step.t}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}
