import type { Metadata } from "next";
import Link from "next/link";
import InnerPageHero from "@/components/InnerPageHero";
import PageCTA from "@/components/PageCTA";
import BlogGrid from "@/components/BlogGrid";
import { blogPosts, formatBlogDate } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Orthopedic Health Blog | Dr. Manu Gautam",
  description:
    "Practical, doctor-written guides on knee replacement recovery, ACL injuries, back pain, bone health, exercises and more — from Dr. Manu Gautam, orthopedic surgeon in Ghaziabad.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <main>
      <InnerPageHero
        eyebrow="Health knowledge centre"
        title="Bone & Joint Health Blog"
        description="Clear, honest and practical guides written for patients — understand conditions, treatments and recovery before you ever sit in the clinic."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured article */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group mb-14 grid overflow-hidden rounded-[1.75rem] border border-slate-100 shadow-lg shadow-primary/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 lg:grid-cols-2"
          >
            <div className="relative h-64 overflow-hidden lg:h-auto lg:min-h-[380px]">
              <img
                src={featured.coverImage}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-950/10" />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-primary backdrop-blur-sm">
                Featured · {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center bg-gradient-to-br from-slate-50 to-teal-50 p-8 md:p-12">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <time dateTime={featured.date}>{formatBlogDate(featured.date)}</time>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>{featured.readTime}</span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-primary md:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
                {featured.summary}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Read the full guide
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Category filter + grid */}
          <BlogGrid posts={rest} />
        </div>
      </section>

      <PageCTA
        title="Have a question about your bone or joint health?"
        description="Articles can educate, but a consultation gives you answers for your specific situation. Book a visit for a personalised assessment."
      />
    </main>
  );
}
