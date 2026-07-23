import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerPageHero from "@/components/InnerPageHero";
import PageCTA from "@/components/PageCTA";
import { getService, services } from "@/lib/site-data";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Treatment Not Found" };

  return {
    title: `${service.title} in Ghaziabad | Dr. Manu Gautam`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: service.title,
    description: service.summary,
    about: { "@type": "MedicalProcedure", name: service.title },
    reviewedBy: { "@type": "Physician", name: "Dr. Manu Gautam" },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InnerPageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.summary}
        image={service.image}
        breadcrumbs={[{ label: "Treatments", href: "/services" }, { label: service.shortTitle }]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Overview</p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-slate-900 md:text-4xl">Understanding your treatment options</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">{service.description}</p>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">Care begins with assessment</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Recommendations follow a clinical examination and review of the imaging or tests that are relevant to you.</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198A5.971 5.971 0 0012 12.75a5.971 5.971 0 00-5.059 2.772m11.118 0a3 3 0 00-4.682 2.72M15 6.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">The decision is shared</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Expected benefits, alternatives, limitations and recovery needs are discussed before you decide how to proceed.</p>
              </div>
            </div>

            <section className="mt-16">
              <p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Who may benefit</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">Conditions commonly assessed</h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.conditions.map((condition) => (
                  <div key={condition} className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 text-sm font-medium text-slate-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary"><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg></span>
                    {condition}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-16 grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Care options</p>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">What treatment may include</h2>
                <ul className="mt-6 space-y-3">
                  {service.treatments.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{item}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-7 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Potential goals</p>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold">What care aims to support</h2>
                <ul className="mt-6 space-y-4">
                  {service.benefits.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-white/80"><svg className="mt-0.5 h-5 w-5 shrink-0 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>{item}</li>)}
                </ul>
              </div>
            </section>

            <section className="mt-16 rounded-[1.5rem] border border-primary/10 bg-primary/5 p-7 md:p-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm"><svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></span>
                <div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Recovery &amp; rehabilitation</p><h2 className="mt-2 text-2xl font-bold text-slate-900">Progress at the right pace</h2><p className="mt-3 text-sm leading-7 text-slate-600">{service.recovery}</p></div>
              </div>
            </section>

            <section className="mt-16">
              <p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Common questions</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">Frequently asked questions</h2>
              <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-slate-900">
                      {faq.question}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary transition-transform group-open:rotate-45"><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></span>
                    </summary>
                    <p className="max-w-3xl pt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="lg:relative">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5">
                <p className="text-sm font-semibold text-slate-900">Discuss your symptoms</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">Request an appointment and the clinic team will contact you to arrange a suitable time.</p>
                <Link href="/contact" className="mt-5 flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-light px-5 py-3 text-sm font-bold text-white">Book consultation</Link>
                <a href="tel:+919769761602" className="mt-3 flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:border-primary/30 hover:text-primary">Call +91 9769761602</a>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">Quick note</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Information on this page is educational and does not replace an examination or individual medical advice.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-sm font-semibold uppercase tracking-[0.17em] text-secondary">Explore more</p><h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">Related treatments</h2></div>
            <Link href="/services" className="text-sm font-bold text-primary hover:underline">View all treatments</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="h-36 overflow-hidden"><img src={item.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                <div className="p-5"><p className="font-bold text-slate-900 group-hover:text-primary">{item.shortTitle}</p><p className="mt-1 text-xs text-slate-500">{item.eyebrow}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA title={`Have questions about ${service.shortTitle.toLowerCase()}?`} description="Book a consultation for an assessment and advice based on your symptoms, examination and recovery goals." />
    </main>
  );
}
