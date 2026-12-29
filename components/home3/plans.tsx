import type { Locale } from "@/lib/locale-path";
import { localizedPath } from "@/lib/locale-path";
import { readPlans } from "@/lib/plans";
import type { Home3Copy } from "@/lib/home3-copy";
import { PlansCards } from "./plans-cards";

/** The four plans. `glow` puts them on the page's soft colours (/how-it-works). */
export async function Plans({ t, locale, glow }: { t: Home3Copy; locale: Locale; glow?: boolean }) {
  const data = await readPlans(locale);
  if (!data) return null;
  return (
    <section className={glow ? "co3-plans co3-onglow" : "co3-plans"} id="plans">
      {/* Older links, here and in Studio, still say #price. */}
      <span id="price" className="co3-anc" />
      {glow && <div className="co3-glow co3-glow-fill" aria-hidden="true" />}
      <div className="co3-wrap">
        <h2 className="co3-h2">{t.plans.h}</h2>
        <p className="co3-sub">{t.plans.sub}</p>
        <PlansCards data={data} t={t.plans} locale={locale} compareHref={localizedPath("/pricing", locale)} />
        {t.plans.vat && <p className="co3-pl-vat">{t.plans.vat}</p>}
      </div>
    </section>
  );
}
