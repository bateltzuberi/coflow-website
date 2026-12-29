import Image from "next/image";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { getHomeCopy } from "@/lib/home-copy";
import { freeSignupUrl } from "@/lib/plans";
import { TOUR } from "@/lib/tour";
import { TypedLine } from "@/components/home/typed-line";
import { ClipPlayer } from "./clip-player";
import { Orb } from "./icons";
import { Rich } from "./rich";

/** Hero: the orb, the headline, who it is built for (typed), what is inside in three cards, sign-up. */
export function Hero({ t, locale }: { t: Home3Copy; locale: Locale }) {
  // The same line and words as /for/[source], kept once in lib/home-copy.ts.
  const { builtFor, audiences } = getHomeCopy(locale).hero;
  const { feats, pics } = t.hero;
  const pictures = [
    <span key="mail" className="co3-vz" aria-hidden="true">
      <span className="co3-v-page">
        <u />
        <Image src="/home/examples/agency.jpg" alt="" width={700} height={355} sizes="200px" />
      </span>
      <span className="co3-v-mail">
        <small>{pics.mailNo}</small>
        <b>{pics.mail}</b>
        <i />
        <i />
      </span>
    </span>,
    <span key="course" className="co3-vz" aria-hidden="true">
      <span className="co3-v-les">
        <b>{pics.course}</b>
        {pics.lessons.map((l, i) => (
          <em key={l}>
            <i>{i < 2 ? "✓" : "▶"}</i>
            {l}
          </em>
        ))}
      </span>
      <span className="co3-v-club">
        <Image src="/home/examples/club.jpg" alt="" width={882} height={448} sizes="240px" />
      </span>
    </span>,
    <span key="content" className="co3-vz" aria-hidden="true">
      <span className="co3-v-cal">
        <Image src={t.shots.cal} alt="" width={700} height={410} sizes="260px" />
      </span>
      <span className="co3-v-new">
        <Image src={t.shots.posts[2]} alt="" width={190} height={234} sizes="120px" />
      </span>
    </span>,
  ];
  return (
    <section className="co3-wrap co3-hero co3-hc">
      <Orb className="co3-horb" />
      <h1>
        <Rich text={t.hero.h1} locale={locale} />
      </h1>
      <TypedLine lead={builtFor} words={audiences} />
      <ul className="co3-feats">
        {feats.map((f, i) => (
          <li key={f.title}>
            {pictures[i]}
            <span className="co3-fct">
              <b>{f.title}</b>
              <small>{f.sub}</small>
            </span>
          </li>
        ))}
      </ul>
      <a className="co3-signup" href={freeSignupUrl(locale)}>
        {t.hero.signup}
      </a>
    </section>
  );
}

/** A tour of the product, in chapters. The files and times: lib/tour.ts. */
export function Demo({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const tour = TOUR[locale];
  return (
    <section className="co3-demo" aria-labelledby="h-demo">
      <div className="co3-wrap">
        <h2 className="co3-h2" id="h-demo">
          <Rich text={t.demo.h} locale={locale} />
        </h2>
        <ClipPlayer clip={tour} label={t.demo.video} words={t.demo} chapters={tour.chapters} />
      </div>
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
          <div className="co3-pair">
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
            </div>
            <div className="co3-miss">
              <div className="co3-e">
                {h.missingPosts} <em>{h.missing.tag}</em>
              </div>
              <div className="co3-f co3-posts">
                <span className="co3-wk">
                  {t.shots.posts.map((src) => (
                    <Image key={src} src={src} alt="" width={190} height={234} sizes="120px" />
                  ))}
                </span>
                <span className="co3-ptx">
                  <b>{h.builtPosts}</b>
                  <em>✓ {h.built.tag}</em>
                </span>
              </div>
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
