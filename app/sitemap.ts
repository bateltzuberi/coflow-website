import type { MetadataRoute } from "next";
import { SOLUTION_SLUGS, GUIDE_SLUGS } from "@/lib/discovery-content";
import { isPreviewDeployment } from "@/lib/indexing";
import { SITE } from "@/lib/site";
import { getAcademyAreas } from "@/lib/academy";
import { localizedPath, SUPPORTED_LOCALES } from "@/lib/locale-path";
import { blogTranslationPath, getBlogPosts } from "@/lib/blog";
import { COMPARE_PAGES } from "@/lib/compare-landing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPreviewDeployment()) return [];
  const areas = await getAcademyAreas();
  const paths = ["/", "/how-it-works", "/pricing", "/terms", "/privacy", "/accessibility", "/academy", "/solutions", "/guides", "/about", "/blog", ...SOLUTION_SLUGS.map(s => `/solutions/${s}`), ...GUIDE_SLUGS.map(s => `/guides/${s}`), ...areas.map(a => `/academy/${a.id}`)];
  const bilingual = paths.flatMap(path => SUPPORTED_LOCALES.map(locale => ({
    url: `${SITE.url}${localizedPath(path, locale)}`,
    alternates: { languages: {
      he: `${SITE.url}${localizedPath(path, "he")}`,
      en: `${SITE.url}${localizedPath(path, "en")}`,
      "x-default": `${SITE.url}${localizedPath(path, "en")}`,
    } },
  })));
  const articles = (["he", "en"] as const).flatMap((locale) => getBlogPosts(locale).map((post) => {
    const url = `${SITE.url}/${locale}/blog/${post.slug}`;
    const translation = blogTranslationPath(post);
    if (!translation) return { url, alternates: { languages: { [locale]: url, "x-default": url } } };
    const he = locale === "he" ? url : `${SITE.url}${translation}`;
    const en = locale === "en" ? url : `${SITE.url}${translation}`;
    return { url, alternates: { languages: { he, en, "x-default": en } } };
  }));
  const englishOnly = COMPARE_PAGES.map((page) => page.path);
  return [
    ...bilingual,
    ...articles,
    ...englishOnly.map((path) => {
      const url = `${SITE.url}${localizedPath(path, "en")}`;
      return { url, alternates: { languages: { en: url, "x-default": url } } };
    }),
  ];
}
