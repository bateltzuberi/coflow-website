import type { Metadata } from "next";

import "../home3.css";
import { MotionRoot } from "@/components/home3/motion-root";
import { PlansTable } from "@/components/home3/plans-table";
import { Footer, ToTop, TopBar } from "@/components/home3/shell";
import { JsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getHome3Copy } from "@/lib/home3-copy";
import { readPlans } from "@/lib/plans";
import { TABLE_COPY } from "@/lib/plans-table";

// The comparison of all the plans, as Batel approved it on 2026-12-29. Prices
// and names come from the Studio (lib/plans.ts), the rows from lib/plans-table.ts.
// ?c=y opens it on yearly prices, as she left the cards.

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata({ title: TABLE_COPY[locale].metaTitle, description: getHome3Copy(locale).plans.sub, path: "/pricing", locale });
}

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ c?: string | string[] }> }) {
  const locale = await getLocale();
  const t = getHome3Copy(locale);
  const c = TABLE_COPY[locale];
  const [{ c: cycle }, data] = await Promise.all([searchParams, readPlans(locale)]);
  // A comparison with no prices would mislead: let it fail loudly, and be tried again.
  if (!data) throw new Error("The Studio did not send the plans");
  return (
    <MotionRoot className="co3 co3-cq" lang={locale} dir={t.dir}>
      <span id="top" />
      <JsonLd data={webPageJsonLd(c.metaTitle, t.plans.sub, "/pricing", locale)} />
      <TopBar t={t} locale={locale} current="plans" />
      <main>
        <section className="co3-cmp">
          <div className="co3-wrap">
            <h1 className="co3-h2">{c.title}</h1>
            <p className="co3-sub">{t.plans.sub}</p>
            <PlansTable data={data} t={t.plans} locale={locale} startYearly={cycle === "y"} />
            {t.plans.vat && <p className="co3-pl-vat">{t.plans.vat}</p>}
          </div>
        </section>
      </main>
      <Footer t={t} locale={locale} path="/pricing" />
      <ToTop t={t} />
    </MotionRoot>
  );
}
