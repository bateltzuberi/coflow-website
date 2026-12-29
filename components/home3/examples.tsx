"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { Rich } from "./rich";

/** One moving strip of pages built in Coflow. A click opens the whole page in a window. */
export function Examples({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const g = t.examples;
  const win = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const page = at === null ? null : g.items[at];

  useEffect(() => {
    if (at === null) return;
    win.current?.showModal();
    title.current?.focus();
  }, [at]);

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
      <dialog
        ref={win}
        className="co3-page"
        aria-labelledby="co3-page-t"
        onClose={() => setAt(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {page && (
          <>
            <div className="co3-pgh">
              <h2 id="co3-page-t" ref={title} tabIndex={-1}>
                {page.alt}
              </h2>
              <button type="button" aria-label={g.close} onClick={() => win.current?.close()}>
                ✕
              </button>
            </div>
            <div className="co3-pgb" tabIndex={0}>
              {/* Up to 15,000px tall: past what the image optimizer resizes, so served as it is. */}
              <Image src={page.full[0]} alt={`${g.fullAlt} ${page.alt}`} width={page.full[1]} height={page.full[2]} unoptimized />
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
