import Link from "next/link";
import { WHATSAPP_LINK, WhatsAppIcon } from "@/lib/clinic";

type PageCTAProps = {
  title?: string;
  description?: string;
};

export default function PageCTA({
  title = "Ready to move with less pain?",
  description = "Book a consultation for a careful assessment, a clear explanation of your options, and a treatment plan built around you.",
}: PageCTAProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary-dark to-slate-900 px-6 py-12 text-center shadow-2xl shadow-primary/10 sm:px-12 md:py-16">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              Appointments in Ghaziabad
            </span>
            <h2 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-bold text-white md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-primary transition-all hover:-translate-y-0.5 hover:shadow-xl">
                Request appointment
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <a href="tel:+919769761602" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white/20">
                +91 9769761602
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
