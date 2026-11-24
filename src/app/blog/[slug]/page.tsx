import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, getRelatedPosts } from "@/data/blog";
import { PageShell } from "@/components/ui/PageShell";
import { BlogArticleView } from "@/features/blog/BlogArticleView";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);

  return (
    <PageShell
      eyebrow={`BLOG // ${post.category}`}
      title={post.title}
      description={post.excerpt}
      backHref="/blog"
      backLabel="Back to Blog"
    >
      <BlogArticleView post={post} related={related} />
    </PageShell>
  );
}
