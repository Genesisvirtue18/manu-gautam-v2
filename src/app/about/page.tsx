import type { Metadata } from "next";
import InnerPageHero from "@/components/InnerPageHero";
import PageCTA from "@/components/PageCTA";

export const metadata: Metadata = {
  title: "About Dr. Manu Gautam | Orthopaedic Surgeon",
  description:
    "Learn about Dr. Manu Gautam's qualifications, patient-first approach and experience in joint replacement, arthroscopy and orthopaedic care.",
};

const credentials = [
  { title: "MBBS", detail: "Rajiv Gandhi University of Health Sciences", icon: "01" },
  { title: "Diploma in Orthopaedics", detail: "Santosh University", icon: "02" },
  { title: "DNB — Orthopaedics", detail: "National Board of Examinations", icon: "03" },
  { title: "18+ years", detail: "Clinical and surgical experience", icon: "04" },
];

const principles = [
  { title: "Listen first", text: "Your symptoms, concerns, lifestyle and recovery goals shape the consultation from the beginning." },
  { title: "Explain clearly", text: "Findings and options are discussed in straightforward language so you can make an informed decision." },
  { title: "Treat appropriately", text: "Non-surgical care is considered whenever suitable; surgery is advised when its expected benefit supports it." },
  { title: "Recover together", text: "Follow-up and rehabilitation guidance help you progress safely from treatment to everyday activity." },
];

export default function AboutPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="Meet your orthopaedic specialist"
        title="Experience guided by empathy"
        description="Dr. Manu Gautam combines modern orthopaedic practice with an approachable, patient-first consultation style—helping people understand their condition and move forward with confidence."
        image="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlANLh42L6KR9Zk1Km5oGJ4KRiJFJWu5un0SCA1HrP-pRYpYbx1A_gwMoI60TpzbX4jFI7-yLY60r2dQ1k0Uq4oc2pLr9TcBdCe0LqAvS7NJX21qrguFB1ZkpJCXdDNOCCrrxw2eSZJp5sq=s1360-w1360-h1020-rw"
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Professional profile</span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-slate-900 md:text-5xl">Focused on restoring movement and quality of life</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>Dr. Manu Gautam is an orthopaedic and joint replacement surgeon serving patients in Ghaziabad and the surrounding region. His areas of interest include knee and hip replacement, arthroscopy, sports injuries, fracture care and common musculoskeletal conditions.</p>
            <p>His approach begins with accurate assessment and a clear understanding of what matters to the patient—whether that means walking comfortably, returning to work, resuming sport or simply managing daily activities with greater independence.</p>
            <p>Where surgery is appropriate, treatment is planned around the individual rather than the X-ray alone. Where it is not, conservative options and realistic next steps are explained without unnecessary complexity.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Training &amp; experience</span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900 md:text-5xl">A strong clinical foundation</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Formal orthopaedic training supported by years of practical experience in diagnosis, surgery and recovery planning.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{item.icon}</span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem]">
              <img src="/clinic-modern.jpg" alt="Modern orthopaedic clinic interior" className="aspect-[5/4] h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/15 p-5 text-white backdrop-blur-md">
                <p className="font-semibold">Care in Ghaziabad</p>
                <p className="mt-1 text-sm text-white/75">Consultations at House of Care, Indirapuram and AVee Hospital, Vaishali.</p>
              </div>
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">The care philosophy</span>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900 md:text-5xl">Good care should feel clear, considered and personal</h2>
              <div className="mt-8 space-y-6">
                {principles.map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white">{index + 1}</span>
                    <div><h3 className="font-bold text-slate-900">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCTA title="Let’s understand what is limiting your movement" description="A consultation is the first step toward a clear diagnosis and a practical treatment plan designed for your needs." />
    </main>
  );
}
