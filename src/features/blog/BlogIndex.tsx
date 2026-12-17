"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS, type BlogCategory } from "@/data/blog";
import { InstrumentPanel } from "@/components/ui/InstrumentPanel";

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Announcement",
  "Engineering",
  "Architecture",
  "Design Systems",
];

export function BlogIndex() {
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");

  const filtered =
    selected === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selected);

  return (
    <div>
      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-[var(--radius-sm)] border px-4 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-[var(--border-flare)] bg-[var(--text)] font-medium text-[#060608]"
                  : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--muted-strong)] hover:border-[var(--border-medium)] hover:text-[var(--text)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className={post.featured && selected === "All" ? "md:col-span-2" : ""}
          >
            <InstrumentPanel aura={post.aura} className="h-full">
              <article className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-[var(--radius-sm)] border border-[var(--border-flare)] bg-[rgba(255,90,31,0.1)] px-3 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[0.68rem] text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold tracking-[0.01em] text-[var(--text)] transition-colors group-hover:text-[var(--flare-bright)] sm:text-3xl">
                    {post.title}
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-xs">
                  <span className="text-[var(--muted)]">
                    {post.author.name} · {post.author.role}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--flare-bright)]">
                    Read article
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </article>
            </InstrumentPanel>
          </Link>
        ))}
      </div>
    </div>
  );
}
