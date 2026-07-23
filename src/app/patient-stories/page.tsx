import type { Metadata } from "next";
import InnerPageHero from "@/components/InnerPageHero";
import Testimonials from "@/components/Testimonials";
import PageCTA from "@/components/PageCTA";

export const metadata: Metadata = {
  title: "Patient Stories | Dr. Manu Gautam",
  description:
    "Read patient experiences of orthopaedic consultation, treatment and recovery with Dr. Manu Gautam in Ghaziabad.",
};

export default function PatientStoriesPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="Patient experiences"
        title="Recovery stories that inspire confidence"
        description="Every recovery is different. Read how patients describe their consultation, treatment and journey back to the activities that matter to them."
        breadcrumbs={[{ label: "Patient Stories" }]}
      />
      <Testimonials />
      <section className="bg-white pb-8">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs leading-5 text-slate-400">Patient experiences are individual and outcomes vary by condition, treatment, health and rehabilitation. Testimonials do not guarantee a particular result.</p>
        </div>
      </section>
      <PageCTA title="Your recovery journey can start with one conversation" />
    </main>
  );
}
