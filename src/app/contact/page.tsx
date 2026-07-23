import type { Metadata } from "next";
import InnerPageHero from "@/components/InnerPageHero";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Book an Appointment | Dr. Manu Gautam",
  description:
    "Request an orthopaedic consultation with Dr. Manu Gautam at Indirapuram or Vaishali, Ghaziabad. Call or send an appointment enquiry online.",
};

export default function ContactPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="Appointments & enquiries"
        title="Let’s get you moving forward"
        description="Tell us what you are experiencing and which clinic is convenient. The clinic team will contact you to help arrange your consultation."
        breadcrumbs={[{ label: "Contact" }]}
      />
      <Contact />
      <section className="bg-slate-50 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Before your visit</span>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">Bring what helps tell the full story</h2>
                <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-600">
                  {["Previous X-rays, MRI scans or reports", "A list of current medicines and medical conditions", "Details of earlier treatment, injections or physiotherapy", "Comfortable clothing if movement assessment is likely"].map((item) => (
                    <li key={item} className="flex gap-3"><svg className="mt-0.5 h-5 w-5 shrink-0 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary to-primary-dark p-8 text-white md:p-12">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Urgent symptoms?</span>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold">Please seek emergency care</h2>
                <p className="mt-4 text-sm leading-7 text-white/75">The online form is not monitored as an emergency service. For severe injury, open wounds, loss of sensation, a cold or pale limb, chest pain, breathing difficulty, or rapidly worsening symptoms, visit the nearest emergency department.</p>
                <a href="tel:112" className="mt-7 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-primary">Emergency helpline: 112</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
