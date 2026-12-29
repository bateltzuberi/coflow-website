import type { Metadata } from "next";
import type { CSSProperties } from "react";

import "../home3.css";
import { ArrowDown, Orb } from "@/components/home3/icons";
import { HowPic } from "@/components/home3/how-pics";
import { ClipPlayer } from "@/components/home3/clip-player";
import { MotionRoot } from "@/components/home3/motion-root";
import { Plans } from "@/components/home3/plans";
import { Rich } from "@/components/home3/rich";
import { Footer, ToTop, TopBar } from "@/components/home3/shell";
import { JsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getHome3Copy } from "@/lib/home3-copy";
import { POST_CLIP } from "@/lib/tour";

// How it works (Batel, 2026-12-21): what is in the studio, in four parts, each
// a few practical cards. On a laptop each part is a panel the next one slides
// over (motion-root). Ends with the plans (Batel, 2026-12-29).
// Words: lib/home3-copy.ts (howPage). Look: app/home3.css.

const TITLE = { he: "איך קופלו עובד", en: "How Coflow works" } as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getHome3Copy(locale).howPage;
  return buildMetadata({ title: TITLE[locale], description: t.sub, path: "/how-it-works", locale });
}

export default async function HowItWorksPage() {
  const locale = await getLocale();
  const t = getHome3Copy(locale);
  const h = t.howPage;
  return (
    <MotionRoot className="co3 co3-cq" lang={locale} dir={t.dir}>
      <span id="top" />
      <JsonLd data={webPageJsonLd(TITLE[locale], h.sub, "/how-it-works", locale)} />
      <div className="co3-glow" aria-hidden="true" />
      <TopBar t={t} locale={locale} current="how" />
      <main>
        <section className="co3-wrap co3-hh">
          <Orb className="co3-horb" />
          <span className="co3-eye">{h.eye}</span>
          <h1>
            <Rich text={h.h1} locale={locale} />
          </h1>
          <p>
            <Rich text={h.sub} locale={locale} />
          </p>
          <nav className="co3-toc" aria-label={h.toc}>
            {h.sections.map((s, n) => (
              <a key={s.id} href={`#a-${s.id}`}>
                <span className="co3-tn">0{n + 1}</span>
                <b>{s.title}</b>
                <small>{s.intro}</small>
                <span className="co3-ta">
                  <ArrowDown />
                </span>
              </a>
            ))}
          </nav>
        </section>
        <div className="co3-stack">
          {h.sections.map((s, n) => [
            <span key={`a${s.id}`} className="co3-anc" id={`a-${s.id}`} />,
            <section key={s.id} className="co3-hs" aria-labelledby={`h-${s.id}`}>
              <div className="co3-wrap">
                <div className="co3-hd">
                  <span className="co3-num">0{n + 1}</span>
                  <h2 id={`h-${s.id}`}>{s.title}</h2>
                  <p>
                    <Rich text={s.intro} locale={locale} />
                  </p>
                </div>
                {s.id === "content" && <ClipPlayer clip={POST_CLIP[locale]} label={t.demo.post} words={t.demo} />}
                <div className="co3-hcards" style={{ "--n": s.cards.length } as CSSProperties}>
                  {s.cards.map((c) => (
                    <article key={c.title} className="co3-hcard">
                      <HowPic kind={c.pic} p={t.pic} shots={t.shots} />
                      <div>
                        <h3>
                          <Rich text={c.title} locale={locale} />
                        </h3>
                        <p>
                          <Rich text={c.text} locale={locale} />
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>,
          ])}
        </div>
        <Plans t={t} locale={locale} glow />
      </main>
      <Footer t={t} locale={locale} path="/how-it-works" />
      <ToTop t={t} />
    </MotionRoot>
  );
}
