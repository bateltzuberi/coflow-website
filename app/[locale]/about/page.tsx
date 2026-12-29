import type { Metadata } from "next";

import "@/app/home3.css";
import { AboutClosing, AboutSections } from "@/components/home3/about-sections";
import { MotionRoot } from "@/components/home3/motion-root";
import { Footer, ToTop, TopBar } from "@/components/home3/shell";
import { JsonLd, buildMetadata, softwareApplicationJsonLd, webPageJsonLd } from "@/lib/seo";
import { getAboutCopy } from "@/lib/about-copy";
import { getHome3Copy } from "@/lib/home3-copy";
import { getLocale } from "@/lib/locale";

// About, in the home page's design (Batel, 2026-12-22; her full story 2026-12-29):
// same top bar and footer, closing with her photo and name. Words: lib/about-copy.ts. Look: app/home3.css (co3-ab…).

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const a = getAboutCopy(locale);
  return buildMetadata({ title: a.title, description: a.description, path: "/about", locale });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = getHome3Copy(locale);
  const a = getAboutCopy(locale);
  return (
    <MotionRoot className="co3 co3-cq" lang={locale} dir={t.dir}>
      <span id="top" />
      <JsonLd data={webPageJsonLd(a.title, a.description, "/about", locale, "AboutPage")} />
      <JsonLd data={softwareApplicationJsonLd(locale)} />
      <div className="co3-glow" aria-hidden="true" />
      <TopBar t={t} locale={locale} current="about" />
      <main>
        <AboutSections a={a} locale={locale} />
        <AboutClosing a={a} t={t} locale={locale} />
      </main>
      <Footer t={t} locale={locale} path="/about" />
      <ToTop t={t} />
    </MotionRoot>
  );
}
