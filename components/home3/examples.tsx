"use client";

import Image from "next/image";
import { useState } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { PageWindow } from "./page-window";
import { Rich } from "./rich";

/** One moving strip of pages built in Coflow. A click opens the whole page in a window. */
export function Examples({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const g = t.examples;
  const [at, setAt] = useState<number | null>(null);
  const x = at === null ? null : g.items[at];
  const page = x && { title: x.alt, alt: `${g.fullAlt} ${x.alt}`, full: x.full };

  // The strip is drawn twice so it can loop; the second copy is for the eye only.
  const figs = (copy: boolean) =>
    g.items.map((x, i) => (
      <figure key={`${copy ? "b" : "a"}${x.src}`} aria-hidden={copy || undefined}>
        <button type="button" className="co3-open" tabIndex={copy ? -1 : undefined} aria-label={`${g.open} ${x.alt}`} onClick={() => setAt(i)}>
          <span className="co3-shot">
            <Image src={x.src} alt="" width={882} height={448} sizes="380px" />
          </span>
        </button>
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
      <PageWindow page={page} close={g.close} onClose={() => setAt(null)} />
    </section>
  );
}
