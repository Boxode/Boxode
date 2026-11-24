import { boxode30Post } from "./posts/boxode-3-0";
import { duneuiV4Post } from "./posts/duneui-v4";
import { clearcutWasmPost } from "./posts/clearcut-wasm";
import { duneuiIconsPost } from "./posts/duneui-icons";
import type { BlogPost } from "./types";

export type { BlogCategory, BlogPost, BlogSection, BlogCallout } from "./types";

export const BLOG_POSTS: BlogPost[] = [
  boxode30Post,
  duneuiV4Post,
  clearcutWasmPost,
  duneuiIconsPost,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, 2);
}
