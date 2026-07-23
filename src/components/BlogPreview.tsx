import Link from "next/link";
import { blogPosts, formatBlogDate } from "@/lib/blog-data";

export default function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="relative bg-white py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-secondary">
              From the health blog
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3rem)] font-bold text-slate-900">
              News, guides &amp; <span className="text-gradient">patient education</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Honest, doctor-written answers to the questions patients ask most —
              before and after treatment.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3 text-sm font-bold text-primary shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            View all articles
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative block h-48 overflow-hidden"
                aria-label={`Read: ${post.title}`}
              >
                <img
                  src={post.coverImage}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm">
                  {post.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-500 line-clamp-3">
                  {post.summary}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary"
                >
                  Read article
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
