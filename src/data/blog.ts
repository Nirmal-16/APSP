import type { ResearchAreaSlug } from "@/data/research-areas";
import { slugify } from "@/lib/slugify";

// Blog articles shown on the Insights page, newest first; each also gets its
// own page at /insights/blog/<slug>. `author` is a name exactly as in
// data/people.ts (linking to their profile); any other name shows as plain text.
//
// Write `body` as plain text:
//   - a blank line starts a new paragraph
//   - "## " at the start of a line makes a heading
//   - "- " at the start of lines makes a bullet list
//   - "> " at the start of a line makes a pull quote
//   - "![Caption](/blog/figure.jpg)" on its own line adds a figure — put the
//     image in /public/blog; any size works

export interface BlogPost {
  title: string;
  excerpt: string;
  author: string;
  date: string; // e.g. "2026-06-01"
  tags: string[];
  area?: ResearchAreaSlug;
  cover?: { src: string; alt: string };
  body: string;
}

// The client hasn't sent any articles yet; while this is empty the Blog
// section is hidden from the Insights page.
export const blogPosts: BlogPost[] = [];

// URL-safe id used for each article's page, e.g. /insights/blog/plasma-assisted-ignition-explained
export function postSlug(post: BlogPost) {
  return slugify(post.title);
}

// About 200 words a minute.
export function readingTime(post: BlogPost) {
  return Math.max(1, Math.round(post.body.split(/\s+/).length / 200));
}
