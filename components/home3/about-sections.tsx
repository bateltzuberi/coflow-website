import type { Locale } from "@/lib/locale-path";
import type { getAboutCopy } from "@/lib/about-copy";
import { Orb } from "./icons";
import { Rich } from "./rich";

/** /about: her story, the yellow band that answers it, two cards, the company line. */
export function AboutSections({ a, locale }: { a: ReturnType<typeof getAboutCopy>; locale: Locale }) {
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
        {a.story.map((p) => (
          <p key={p}>
            <Rich text={p} locale={locale} />
          </p>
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
        <p className="co3-abco">
          <span>
            {a.company} <span dir="ltr">SheBossIt (Cyprus) Ltd</span>
          </span>
          <a href="mailto:contact@shebossit.com" dir="ltr">
            contact@shebossit.com
          </a>
        </p>
      </section>
    </>
  );
}
