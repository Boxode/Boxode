import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { BlogIndex } from "@/features/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Blog & Engineering Log",
  description:
    "Release announcements, architecture deep dives, and design system notes from the Boxode open-source division.",
};

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="DISPATCH // BLOG"
      title="Engineering notes &"
      titleAccent="release logs."
      description="Deep dives into zero-runtime Tailwind CSS v4 primitives, local-first WebAssembly pipelines, Rust native engines, and building open source in public."
    >
      <BlogIndex />
    </PageShell>
  );
}
