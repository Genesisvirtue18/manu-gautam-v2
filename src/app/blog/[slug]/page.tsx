import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageCTA from "@/components/PageCTA";
import { blogPosts, getBlogPost, formatBlogDate } from "@/lib/blog-data";
import { WHATSAPP_LINK, WhatsAppIcon } from "@/lib/clinic";
import { CLINIC } from "@/lib/clinic";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | Dr. Manu Gautam`,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      authors: ["Dr. Manu Gautam"],
    },
  };
}

const serviceLinkMap: Record<string, { href: string; label: string }> = {
  "Joint Replacement": { href: "/services/joint-replacement", label: "Joint Replacement care" },
  "Sports Injuries": { href: "/services/sports-injury", label: "Sports Injury care" },
  "Spine Care": { href: "/services/spine-back-care", label: "Spine & Back care" },
  "Bone Health": { href: "/services", label: "Orthopaedic care" },
  Recovery: { href: "/services", label: "Orthopaedic care" },
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const serviceLink = serviceLinkMap[post.category] ?? { href: "/services", label: "Orthopaedic care" };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: {
      "@type": "Physician",
      name: "Dr. Manu Gautam",
      medicalSpecialty: "Orthopedic",
    },
    publisher: { "@type": "Organization", name: "Dr. Manu Gautam Clinic" },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-28 pb-10 sm:pt-36 md:pb-14">
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <svg className="h-3.5 w-3.5 text-slate-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L10.94 10 7.23 6.29a.75.75 0 111.06-1.06l4.24 4.24a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.08 0z" clipRule="evenodd" />
            </svg>
            <Link href="/blog" className="transition-colors hover:text-primary">Blog</Link>
            <svg className="h-3.5 w-3.5 text-slate-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L10.94 10 7.23 6.29a.75.75 0 111.06-1.06l4.24 4.24a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 01-1.08 0z" clipRule="evenodd" />
            </svg>
            <span className="font-medium text-primary">{post.category}</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {post.category}
          </span>
          <h1 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-slate-100 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white">MG</span>
              <div>
                <p className="text-sm font-bold text-slate-900">{CLINIC.doctorName}</p>
                <p className="text-xs text-slate-500">Orthopedic &amp; Joint Replacement Surgeon</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500 sm:ml-auto">
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[1.5rem] shadow-2xl shadow-primary/10">
            <img src={post.coverImage} alt={post.title} className="aspect-[16/8] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <article className="min-w-0">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-heading)] prose-headings:text-slate-900 prose-p:leading-8 prose-li:leading-7">
                {post.content}
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-7 text-white sm:flex-row sm:items-center md:p-8">
              <div className="flex-1">
                <p className="text-sm font-semibold uppercase tracking-wider text-white/70">Experiencing related symptoms?</p>
                <p className="mt-2 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug">
                  Get a personalised assessment instead of self-diagnosing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={serviceLink.href} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5">
                  {serviceLink.label}
                </Link>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <p className="mt-10 rounded-xl bg-slate-50 p-5 text-xs leading-6 text-slate-400">
              <strong className="text-slate-500">Disclaimer:</strong> This article is for general education only and does not constitute medical advice, diagnosis or treatment. Conditions and recoveries vary between individuals â€” always consult a qualified doctor for guidance specific to your health.
            </p>
          </article>

          <aside className="lg:relative">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5">
                <p className="text-sm font-bold text-slate-900">Book a consultation</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Prefer personalised advice over general guides? Meet {CLINIC.doctorName} for a proper assessment.
                </p>
                <Link href="/contact" className="mt-5 flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-light px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                  Request appointment
                </Link>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp clinic
                </a>
                <a href={CLINIC.phonePrimaryTel} className="mt-3 flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:border-primary/30 hover:text-primary">
                  Call {CLINIC.phonePrimaryDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Keep reading</p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-slate-900">Related articles</h2>
            </div>
            <Link href="/blog" className="text-sm font-bold text-primary hover:underline">
              View all articles
            </Link>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={item.coverImage} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-primary backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-400">
                    {formatBlogDate(item.date)} · {item.readTime}
                  </p>
                  <p className="mt-2 font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}
