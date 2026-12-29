import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseMarkdown, wordCount, type Block } from "./markdown";

export const BLOG_AUTHOR = "Batel Tzuberi, Founder of Coflow";
const DIR = join(process.cwd(), "content/blog");

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  body: string;
  blocks: Block[];
  words: number;
};

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error("Blog post is missing frontmatter");
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    data[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: match[2].trim() };
}

function readPost(file: string): BlogPost {
  const raw = readFileSync(join(DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = data.slug || file.replace(/\.md$/, "");
  for (const key of ["title", "description", "date"] as const) {
    if (!data[key]) throw new Error(`${file} is missing ${key}`);
  }
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    author: data.author || BLOG_AUTHOR,
    body,
    blocks: parseMarkdown(body),
    words: wordCount(body),
  };
}

export function getBlogPosts(): BlogPost[] {
  return readdirSync(DIR).filter((file) => file.endsWith(".md")).map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBlogPost(slug: string): BlogPost | null {
  return getBlogPosts().find((post) => post.slug === slug) ?? null;
}

export function getBlogSlugs(): string[] {
  return getBlogPosts().map((post) => post.slug);
}
