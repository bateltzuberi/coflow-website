import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "./locale-path";
import { parseMarkdown, wordCount, type Block } from "./markdown";

export const BLOG_AUTHOR: Record<Locale, string> = {
  en: "Batel Tzuberi, Founder of Coflow",
  he: "בתאל צוברי, מייסדת קופלו",
};

export type BlogPost = {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  translation?: string;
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

function readPost(locale: Locale, file: string): BlogPost {
  const raw = readFileSync(join(process.cwd(), "content/blog", locale, file), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = data.slug || file.replace(/\.md$/, "");
  for (const key of ["title", "description", "date"] as const) {
    if (!data[key]) throw new Error(`${locale}/${file} is missing ${key}`);
  }
  return {
    locale,
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    author: data.author || BLOG_AUTHOR[locale],
    translation: data.translation || undefined,
    body,
    blocks: parseMarkdown(body),
    words: wordCount(body),
  };
}

export function getBlogPosts(locale: Locale): BlogPost[] {
  const dir = join(process.cwd(), "content/blog", locale);
  return readdirSync(dir).filter((file) => file.endsWith(".md")).map((file) => readPost(locale, file))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBlogPost(locale: Locale, slug: string): BlogPost | null {
  return getBlogPosts(locale).find((post) => post.slug === slug) ?? null;
}

export function getBlogSlugs(locale: Locale): string[] {
  return getBlogPosts(locale).map((post) => post.slug);
}

/** The counterpart URL, only when this article names a real translation. */
export function blogTranslationPath(post: BlogPost): string | null {
  if (!post.translation) return null;
  const other: Locale = post.locale === "he" ? "en" : "he";
  return getBlogPost(other, post.translation) ? `/${other}/blog/${post.translation}` : null;
}
