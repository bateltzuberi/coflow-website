import Image from "next/image";
import { Fragment } from "react";

import { localizedPath, type Locale } from "@/lib/locale-path";
import { PROOF, type AboutCopy } from "@/lib/about-copy";
import type { Home3Copy } from "@/lib/home3-copy";
import { freeSignupUrl } from "@/lib/plans";
import { SUPPORT_EMAIL } from "@/lib/site";
import { Cancelled } from "./cancelled";
import { Orb } from "./icons";
import { Rich } from "./rich";
import { Terms } from "./shell";

const Portrait = ({ a }: { a: AboutCopy }) => (
  <Image className="co3-abpic" src="/founder/batel.jpg" alt={a.sign.name} width={1000} height={1500} sizes="(max-width: 900px) 220px, 360px" />
);

const Sign = ({ a }: { a: AboutCopy }) => (
  <p className="co3-absign">
    <b>{a.sign.name}</b>
    <span>{a.sign.role}</span>
  </p>
);

/** /about: her story, the yellow band, two cards, the systems she cancelled. */
export function AboutSections({ a, locale }: { a: AboutCopy; locale: Locale }) {
  return (
    <>
      <section className="co3-wrap co3-hh co3-ab">
        <Orb className="co3-horb" />
        <span className="co3-eye">{a.eye}</span>
        <h1>
          <Rich text={a.h1} locale={locale} />
        </h1>
      </section>
      <section className="co3-wrap co3-abst">
        {a.story.map((p, i) => (
          <Fragment key={p}>
            <p>
              <Rich text={p} locale={locale} />
            </p>
            {i === 0 && (
              <ul className="co3-abproof">
                {PROOF.map((src, n) => (
                  <li key={src}>
                    <Image src={src} alt={a.proof[n]} width={792} height={450} sizes="220px" />
                  </li>
                ))}
                <li className="co3-abclub">
                  <Image src="/proof/club.webp" alt={a.club.name} width={760} height={420} sizes="220px" />
                  <b>{a.club.count}</b>
                </li>
              </ul>
            )}
          </Fragment>
        ))}
      </section>
      <section className="co3-ct co3-abct">
        <div className="co3-wrap co3-rv">
          <h2 className="co3-h2">
            <Rich text={a.place.h} locale={locale} />
          </h2>
          <p className="co3-l">
            <Rich text={a.place.text} locale={locale} />
          </p>
        </div>
      </section>
      <section className="co3-wrap co3-abcards">
        {a.cards.map((c) => (
          <article key={c.h} className="co3-rv">
            <h2>
              <Rich text={c.h} locale={locale} />
            </h2>
            <p>
              <Rich text={c.text} locale={locale} />
            </p>
          </article>
        ))}
      </section>
      <section className="co3-wrap co3-abmoney co3-rv">
        <h2 className="co3-h2">
          <Rich text={a.money.h} locale={locale} />
        </h2>
        <Cancelled m={a.money} locale={locale} />
        <p>
          <Rich text={a.money.text} locale={locale} />
        </p>
      </section>
    </>
  );
}

/** The end of /about: her photo, her last words, her name, the free sign-up. */
export function AboutClosing({ a, t, locale }: { a: AboutCopy; t: Home3Copy; locale: Locale }) {
  return (
    <section className="co3-close co3-abend">
      <div className="co3-glow co3-glow-fill" aria-hidden="true" />
      <div className="co3-wrap co3-rv co3-rel co3-abduo">
        <Portrait a={a} />
        <div>
          <p className="co3-ablast">
            <Rich text={a.closing} locale={locale} />
          </p>
          <Sign a={a} />
          <a className="co3-signup" href={freeSignupUrl(locale)}>
            {t.hero.signup}
          </a>
          <Terms t={t} />
        </div>
      </div>
      <p className="co3-abco">
        <span>
          {a.company} <span dir="ltr">SHEBOSSIT LTD</span>
        </span>
        <a href={`mailto:${SUPPORT_EMAIL}`} dir="ltr">
          {SUPPORT_EMAIL}
        </a>
      </p>
    </section>
  );
}

/** On the home page, before the plans: who built it, and the way to her story. */
export function Founder({ a, locale }: { a: AboutCopy; locale: Locale }) {
  return (
    <section className="co3-founder">
      <div className="co3-wrap co3-rv co3-abduo">
        <Portrait a={a} />
        <div>
          <h2 className="co3-h2">
            <Rich text={a.home.h} locale={locale} />
          </h2>
          <p className="co3-ablast">
            <Rich text={a.home.text} locale={locale} />
          </p>
          <Sign a={a} />
          <a className="co3-abmore" href={localizedPath("/about", locale)}>
            {a.home.link}
          </a>
        </div>
      </div>
      <div className="co3-wrap co3-abmoney co3-abhome co3-rv">
        <h3>
          <Rich text={a.money.h} locale={locale} />
        </h3>
        <Cancelled m={a.money} locale={locale} receipts={false} />
        <p>
          <Rich text={a.money.text} locale={locale} />
        </p>
      </div>
    </section>
  );
}
