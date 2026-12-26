import type { Metadata } from "next";
import { preload } from "react-dom";
import { SITE } from "@/lib/site";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getLocale, dirFor } from "@/lib/locale";
import { isPreviewDeployment } from "@/lib/indexing";
import { FunnelBeacon } from "@/components/funnel-beacon";
import { getDict } from "@/lib/dictionary";
import { AccessibilityMenu } from "@/components/accessibility-menu";
import { localizedPath } from "@/lib/locale-path";
import "./fonts.css";
import "./globals.css";

// The files every page needs first; the rest load only when a page uses them
// (fonts.css). Red Hat Display is the home page's English face (Batel's pick,
// 2026-10-08): built like Heebo 900 (geometric, even strokes, solid), so the
// English page has the Hebrew's presence. Used through --font-redhat.
const FIRST_FONTS = ["heebo-hebrew", "heebo-latin", "geist-latin", "red-hat-display-latin", "jetbrains-mono-latin"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: !isPreviewDeployment(), follow: !isPreviewDeployment() },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {} },
  // No explicit `icons` — Next.js auto-generates the favicon link tag
  // from `app/icon.png` (file-based icon convention) — the real brand mark on
  // a blue tile, generated from public/brand/coflow-mark-cream.png.
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  for (const f of FIRST_FONTS) preload(`/fonts/${f}-v1.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      className="site-fonts h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {children}
        {/* Anonymous sign-up funnel counts for the Studio's /admin/traffic; never on a preview deploy. */}
        {!isPreviewDeployment() && <FunnelBeacon locale={locale} />}
        {/* The waitlist popup is gone: sign-up is open again (2026-11-25). */}
        {/* On every page, in the page's language (components/accessibility-menu). */}
        <AccessibilityMenu lang={locale} t={getDict(locale).a11y} statementHref={localizedPath("/accessibility", locale)} />
      </body>
    </html>
  );
}
