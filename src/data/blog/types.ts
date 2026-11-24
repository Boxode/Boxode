import type { ProjectAura } from "../ecosystem";

export type BlogCategory = "Announcement" | "Engineering" | "Design Systems" | "Architecture";

export interface BlogCallout {
  variant: "note" | "tip" | "security";
  title: string;
  body: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: {
    lead: string;
    detail: string;
  }[];
  codeTitle?: string;
  code?: string;
  callout?: BlogCallout;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  aura: ProjectAura;
  featured?: boolean;
  repoUrl: string;
  issuesUrl: string;
  liveUrl?: string;
  tldr: string[];
  sections: BlogSection[];
}
