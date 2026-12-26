import { SITE } from "@/lib/site";
import type { Locale } from "@/lib/locale-path";
import type { PublicPlans } from "@/components/home/plans-cards";
import type { Home3Copy } from "@/lib/home3-copy";
import { Rich } from "./rich";
import { Trial } from "./shell";

// The three plans, read from the Studio (studio.coflow.social/api/plans/public),
// the same source as its own plans page, so a price or a card line changes in
// one place. Never type a price here. Re-read every 5 minutes. If the Studio
// can't be read, the section is left out rather than guessed.
// Each button goes to the Studio's /join with that plan: sign-up without a build.
async function readPlans(locale: Locale): Promise<PublicPlans | null> {
  try {
    const res = await fetch(`${SITE.studioAppUrl}/api/plans/public?lang=${locale}`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    return (await res.json()) as PublicPlans;
  } catch {
    return null;
  }
}

export async function Plans({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const data = await readPlans(locale);
  if (!data) return null;
  const { labels } = data;
  const soonWord = labels.soon ?? (locale === "he" ? "בקרוב" : "Soon");
  const tag = locale === "he" ? "he-IL" : "en-US";
  const whole = new Intl.NumberFormat(tag, { maximumFractionDigits: 0 });
  const cents = new Intl.NumberFormat(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const eur = (v: number) => `€${Number.isInteger(v) ? whole.format(v) : cents.format(v)}`;
  return (
    <section className="co3-plans" id="plans">
      {/* Older links, here and in Studio, still say #price. */}
      <span id="price" className="co3-anc" />
      <div className="co3-wrap co3-rv">
        <h2 className="co3-h2">{t.plans.h}</h2>
        <Trial t={t} />
      </div>
      <div className="co3-wrap">
        <div className="co3-pgrid co3-rvs">
          {data.plans.map((p, i) => (
            <div key={p.key} className={p.recommended ? "co3-plan co3-rec" : "co3-plan"}>
              <div className="co3-pl-head">
                <b lang="en">{p.name}</b>
                {p.recommended && <span>{labels.recommended}</span>}
              </div>
              <p className="co3-pl-desc">
                <Rich text={p.headline} locale={locale} />
              </p>
              <div className="co3-pl-price">
                <b>{eur(p.monthlyEur)}</b>
                <span>{labels.perMonth}</span>
              </div>
              <a className="co3-pl-btn" href={`${SITE.studioAppUrl}/join?lang=${locale}&plan=${p.key}&cycle=month`}>
                {p.cta}
              </a>
              <p className="co3-pl-terms">{labels.trialLine}</p>
              {i > 0 && p.listTitle && (
                <p className="co3-pl-lab">
                  <Rich text={p.listTitle} locale={locale} />
                </p>
              )}
              <ul>
                {p.lines.map((l) => (
                  <li key={`${l.strong ?? ""}${l.text}`}>
                    {l.strong && <b>{l.strong} </b>}
                    <Rich text={l.text} locale={locale} />
                    {l.strongAfter && <b> {l.strongAfter}</b>}
                    {l.soon && <em>{soonWord}</em>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {t.plans.vat && <p className="co3-pl-vat">{t.plans.vat}</p>}
      </div>
    </section>
  );
}
