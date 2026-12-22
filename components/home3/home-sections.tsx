import Image from "next/image";

import { SITE } from "@/lib/site";
import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { getHomeCopy } from "@/lib/home-copy";
import { TypedLine } from "@/components/home/typed-line";
import { Orb } from "./icons";
import { Rich } from "./rich";
import { Picks } from "./shell";

/** Hero: the headline, who it is built for (typed, one audience at a time), the orb, the three starts. */
export function Hero({ t, locale }: { t: Home3Copy; locale: Locale }) {
  // The same line and words as /for/[source], kept once in lib/home-copy.ts.
  const { builtFor, audiences } = getHomeCopy(locale).hero;
  return (
    <section className="co3-wrap co3-hero co3-hc">
      <h1>
        <Rich text={t.hero.h1} locale={locale} />
      </h1>
      <TypedLine lead={builtFor} words={audiences} />
      <Orb className="co3-horb" />
      <p className="co3-cta co3-hcta">{t.hero.cta}</p>
      <Picks t={t} locale={locale} />
      <a className="co3-orplan" href="#plans">
        {t.hero.orPlan}
      </a>
    </section>
  );
}

/** Three steps: the studio card shows each step in turn (the clock is in motion-root). */
export function HowSteps({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const h = t.how;
  return (
    <section className="co3-how" id="how">
      <div className="co3-wrap co3-howin">
        <div className="co3-rv">
          <span className="co3-eye">{h.eye}</span>
          <h2 className="co3-h2">
            <Rich text={h.h} locale={locale} />
          </h2>
          <ol className="co3-steps">
            {h.steps.map((s, n) => (
              <li key={s}>
                <i>{n + 1}</i>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="co3-stage co3-rvs" aria-hidden="true">
          <span className="co3-hd">{h.stage}</span>
          <div className="co3-tiles">
            {h.tiles.map((x) => (
              <div key={x.label} className="co3-tile">
                <small>{x.label}</small>
                <b>{x.value}</b>
              </div>
            ))}
          </div>
          <div className="co3-miss">
            <div className="co3-e">
              {h.missing.name} <em>{h.missing.tag}</em>
            </div>
            <div className="co3-f">
              <span className="co3-mini">
                <i />
                <i />
                <s />
                <u />
              </span>
              <span>
                <b>{h.built.name}</b>
                <small>{h.built.sub}</small>
                <em>✓ {h.built.tag}</em>
              </span>
            </div>
            <Orb />
            <div className="co3-sb co3-sb1">{h.bubbleAsk}</div>
            <div className="co3-sb co3-sb2">{h.bubbleDone}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Leads and clients: a full-bleed yellow band with the contacts list. */
export function Leads({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const c = t.leads;
  return (
    <section className="co3-ct">
      <div className="co3-wrap co3-ctin">
        <div className="co3-rv">
          <span className="co3-eye">{c.eye}</span>
          <h2 className="co3-h2">
            <Rich text={c.h} locale={locale} />
          </h2>
          <p className="co3-l">{c.sub}</p>
        </div>
        <div className="co3-list co3-rvs" aria-hidden="true">
          <div className="co3-hd">{c.head}</div>
          {c.rows.map((r) => (
            <div key={r.name} className={r.waiting ? "co3-row co3-wait" : "co3-row co3-ok"}>
              <span className="co3-av">{r.initial}</span>
              <span>
                <b>{r.name}</b>
                <small>{r.did}</small>
              </span>
              <em>{r.status}</em>
            </div>
          ))}
          <Orb />
        </div>
      </div>
    </section>
  );
}

/** 2027: a free plan; one button into the questionnaire at /2027 (no question on the homepage). */
export function Plan2027({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const o = t.plan2027;
  return (
    <section className="co3-o27" id="plan2027">
      <div className="co3-wrap">
        <div className="co3-o27c co3-rvs">
          <div>
            <span className="co3-badge">{o.badge}</span>
            <h2>
              <Rich text={o.h} locale={locale} />
            </h2>
            <p className="co3-one">{o.one}</p>
            <ol className="co3-steps">
              {o.rows.map((r, i) => (
                <li key={r}>
                  <span>{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
            <a className="co3-go2" href={`${SITE.studioAppUrl}/2027?start=1&from=home&lang=${locale}`}>
              {o.button}
            </a>
            <p className="co3-fine">
              <span aria-hidden="true">✓ </span>
              {o.fine}
            </p>
          </div>
          <div className="co3-cov" aria-hidden="true">
            <div className="co3-sheet" />
            <div className="co3-front">
              <div className="co3-fl">
                <div className="co3-a4 co3-c2" dir={t.dir}>
                  <div className="co3-c2top">
                    <small>{o.cover.top}</small>
                  </div>
                  <div className="co3-c2mid">
                    <div className="co3-c2y">{o.cover.year}</div>
                    <p className="co3-c2t">{o.cover.title}</p>
                  </div>
                  <div className="co3-c2bot">
                    <Image src="/brand/coflow-wordmark-blue.png" alt="" width={70} height={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Examples: one moving strip of pages built in Coflow (Studio's own example shots). */
export function Examples({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const g = t.examples;
  const figs = (copy: boolean) =>
    g.items.map((x) => (
      <figure key={`${copy ? "b" : "a"}${x.src}`} aria-hidden={copy || undefined}>
        <div>
          <Image src={x.src} alt={copy ? "" : x.alt} width={882} height={448} sizes="380px" />
        </div>
        <figcaption>{x.alt}</figcaption>
      </figure>
    ));
  return (
    <section className="co3-gal">
      <div className="co3-wrap co3-rv">
        <span className="co3-eye">{g.eye}</span>
        <h2 className="co3-h2">
          <Rich text={g.h} locale={locale} />
        </h2>
      </div>
      <div className="co3-track">
        {figs(false)}
        {figs(true)}
      </div>
    </section>
  );
}
