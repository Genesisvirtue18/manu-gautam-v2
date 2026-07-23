"use client";

import { useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog-data";
import { BLOG_CATEGORIES, formatBlogDate } from "@/lib/blog-data";

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {BLOG_CATEGORIES.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg shadow-primary/25"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-primary/30 hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative block h-52 overflow-hidden"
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
              <h2 className="mt-3 flex-none text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-500 line-clamp-3">
                {post.summary}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary"
              >
                Read article
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-slate-500">
          No articles in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
