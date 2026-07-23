import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // The landing page should render even if the database is down.
  // Any data-dependent route can handle DB failures separately.

  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Testimonials />
      <BlogPreview />
      <CTA />
      <Contact />
    </main>
  );
}
