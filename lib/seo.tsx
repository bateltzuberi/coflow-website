import type { Metadata } from "next";
import { SITE } from "./site";
import { localizedPath, type Locale } from "./locale-path";
import { isPreviewDeployment } from "./indexing";

type PageSEO = {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noindex?: boolean;
  /** The language the page is served in, so a share card says so. */
  locale: "he" | "en";
  /** English-only pages have no Hebrew URL, so hreflang lists English only. */
  englishOnly?: boolean;
  /** A page that exists in one language only. No hreflang pair unless `pair` is set. */
  singleLanguage?: boolean;
  /** Optional hreflang pair, used when a blog article names a real translation. */
  pair?: { he: string; en: string };
  ogType?: "website" | "article";
};

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  noindex,
  locale,
  englishOnly,
  singleLanguage,
  pair,
  ogType,
}: PageSEO): Metadata {
  const url = `${SITE.url}${localizedPath(path, englishOnly ? "en" : locale)}`;
  // The ROOT layout owns the suffix (`template: "%s · Coflow"`), so the page
  // title must not carry one: adding it here printed "How Coflow works · Coflow
  // · Coflow" in the tab and in Google's result on every page of the site.
  // Social cards have no template, so they get the composed form.
  const socialTitle = title.endsWith(SITE.name) ? title : `${title} · ${SITE.name}`;
  const image = ogImage ?? SITE.ogImage;

  return {
    title,
    description,
    metadataBase: new URL(SITE.url),
    alternates: pair
      ? { canonical: url, languages: { he: `${SITE.url}${pair.he}`, en: `${SITE.url}${pair.en}`, "x-default": `${SITE.url}${pair.en}` } }
      : englishOnly || singleLanguage
        ? { canonical: url, languages: { [locale]: url, "x-default": url } }
        : { canonical: url, languages: { he: `${SITE.url}${localizedPath(path, "he")}`, en: `${SITE.url}${localizedPath(path, "en")}`, "x-default": `${SITE.url}${localizedPath(path, "en")}` } },
    robots: noindex || isPreviewDeployment()
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 630, alt: SITE.name }],
      // Hebrew is the site's default; it was marked en_US for every page.
      locale: locale === "en" ? "en_US" : "he_IL",
      alternateLocale: englishOnly || singleLanguage ? undefined : locale === "en" ? ["he_IL"] : ["en_US"],
      type: ogType ?? "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

// Describes the application, not a promise that every roadmap feature is live.
export function softwareApplicationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE.url}/#software`,
    name: SITE.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["he", "en"],
    description: locale === "he"
      ? "מערכת לניהול מותג עם AI: מוצרים, תוכן, משפכים, אנשי קשר ועסקאות באותה סביבת עבודה."
      : "All-in-one platform for coaches and course creators: courses, bookings, payments, email, CRM and a website, with AI built in.",
    url: `${SITE.url}${localizedPath("/", locale)}`,
    publisher: { "@id": `${SITE.url}/#organization` },
    offers: { "@type": "AggregateOffer", lowPrice: "0", highPrice: "99", offerCount: 4, priceCurrency: "EUR", url: `${SITE.url}${localizedPath("/pricing", locale)}` },
  };
}

export function webPageJsonLd(title: string, description: string, path: string, locale: Locale, type = "WebPage") {
  const url = `${SITE.url}${localizedPath(path, locale)}`;
  return {
    "@context": "https://schema.org", "@type": type, "@id": `${url}#page`,
    name: title, description, url, inLanguage: locale,
    isPartOf: { "@id": `${SITE.url}/#website` },
    publisher: { "@id": `${SITE.url}/#organization` },
    about: { "@id": `${SITE.url}/#software` },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org", "@type": "WebSite",
    "@id": `${SITE.url}/#website`, name: SITE.name, alternateName: "קופלו",
    url: SITE.url, inLanguage: ["he", "en"],
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

// JSON-LD: Organization — used in root layout.
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    legalName: "SHEBOSSIT LTD",
    alternateName: "קופלו",
    name: SITE.name,
    url: `${SITE.url}/en`,
    // /logo.png never existed (404); this is the real mark.
    logo: `${SITE.url}/brand/coflow-mark-blue.png`,
  };
}

// JSON-LD: BreadcrumbList — used on deep pages (features, vs, for).
export function breadcrumbsJsonLd(
  items: { name: string; path: string }[],
  locale: "he" | "en",
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${localizedPath(item.path, locale)}`,
    })),
  };
}

// JSON-LD: FAQPage — used where we ship an FAQ block.
export function blogPostingJsonLd(post: {
  title: string;
  description: string;
  path: string;
  date: string;
  author: string;
  locale: Locale;
}) {
  const url = `${SITE.url}${localizedPath(post.path, post.locale)}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: post.locale,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", name: post.author, jobTitle: post.locale === "he" ? "מייסדת קופלו" : "Founder of Coflow" },
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
