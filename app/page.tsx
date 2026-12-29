import type { Metadata } from "next";

import "./home3.css";
import { Founder } from "@/components/home3/about-sections";
import { Examples } from "@/components/home3/examples";
import { Features } from "@/components/home3/features";
import { Tools } from "@/components/home3/tools";
import { TOOLS } from "@/lib/tools-copy";
import { Demo, Hero, HowSteps } from "@/components/home3/home-sections";
import { MotionRoot } from "@/components/home3/motion-root";
import { Plans } from "@/components/home3/plans";
import { Footer, ToTop, TopBar } from "@/components/home3/shell";
import { Voices } from "@/components/home3/voices";
import { JsonLd, softwareApplicationJsonLd, buildMetadata } from "@/lib/seo";
import { getAboutCopy } from "@/lib/about-copy";
import { getLocale } from "@/lib/locale";
import { getHomeCopy } from "@/lib/home-copy";
import { getHome3Copy } from "@/lib/home3-copy";

// The home page, as Batel approved it on 2026-12-29: one thing to do here, sign
// up for free. Order (hers, 2026-12-29): hero, the tour, what
// customers wrote, three steps, examples, every feature, who built it, the
// plans. On a laptop each section is a panel the next one slides over
// (co3-deck, motion-root). Every button goes to Studio's /join.
// Words: lib/home3-copy.ts. Look: app/home3.css. Video: lib/tour.ts.

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getHomeCopy(locale);
  const base = buildMetadata({
    title: t.meta.title,
    description: t.meta.description,
    path: "/",
    locale,
    ogImage: `/og/home-${locale}.png`,
  });
  return {
    ...base,
    title: { absolute: t.meta.title },
    openGraph: { ...base.openGraph, title: t.meta.ogTitle },
    twitter: { ...base.twitter, title: t.meta.ogTitle },
  };
}

export default async function Home() {
  const locale = await getLocale();
  const t = getHome3Copy(locale);
  return (
    <MotionRoot className="co3 co3-cq" lang={locale} dir={t.dir}>
      <span id="top" />
      <JsonLd data={softwareApplicationJsonLd(locale)} />
      <div className="co3-glow" aria-hidden="true" />
      <TopBar t={t} locale={locale} />
      <main className="co3-deck">
        <Hero t={t} locale={locale} />
        <Demo t={t} locale={locale} />
        <Voices locale={locale} />
        <HowSteps t={t} locale={locale} />
        <Examples t={t} locale={locale} />
        {TOOLS[locale].length ? <Tools t={t} locale={locale} /> : <Features t={t} locale={locale} />}
        <Founder a={getAboutCopy(locale)} locale={locale} />
        <Plans t={t} locale={locale} />
      </main>
      <Footer t={t} locale={locale} />
      <ToTop t={t} />
    </MotionRoot>
  );
}
