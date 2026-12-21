import type { Metadata } from "next";

import "./home3.css";
import { Examples, Hero, HowSteps, Leads, Plan2027 } from "@/components/home3/home-sections";
import { MotionRoot } from "@/components/home3/motion-root";
import { Plans } from "@/components/home3/plans";
import { Closing, Footer, ToTop, TopBar } from "@/components/home3/shell";
import { JsonLd, softwareApplicationJsonLd, buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getHomeCopy } from "@/lib/home-copy";
import { getHome3Copy } from "@/lib/home3-copy";

// The home page, as Batel approved it on 2026-12-21 (artifact "coflow.social ·
// new homepage mockup", 1797861132-c1f9). Order: hero with the three starts,
// three steps, leads and clients, the 2027 plan, examples, the plans, and a
// closing section that asks again (she moved it after the plans on purpose).
//
// The three start cards go to Studio's /build with her pick; the plan buttons
// go to Studio's /join with that plan. Words: lib/home3-copy.ts. Look: app/home3.css.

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
      <TopBar t={t} locale={locale} onHome />
      <main>
        <Hero t={t} locale={locale} />
        <HowSteps t={t} locale={locale} />
        <Leads t={t} locale={locale} />
        <Plan2027 t={t} locale={locale} />
        <Examples t={t} locale={locale} />
        <Plans t={t} locale={locale} />
        <Closing t={t} locale={locale} />
      </main>
      <Footer t={t} locale={locale} />
      <ToTop t={t} />
    </MotionRoot>
  );
}
