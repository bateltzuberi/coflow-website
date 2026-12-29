"use client";

import { useRef } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { HowPic } from "./how-pics";
import { ArrowDown } from "./icons";
import { Rich } from "./rich";

// The cards of /how-it-works, in the order she listed them for the home page.
const ORDER = ["crm", "mail", "content", "forms", "book", "land", "course", "club", "pay", "auto", "trig", "blog", "ins"];

/** Scrolls a row to a distance from its start, in either direction of writing. */
export function slideTo(el: HTMLElement, to: number, dir: string) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollTo({ left: dir === "rtl" ? -to : to, behavior: still ? "auto" : "smooth" });
}

/** The two arrows of a row. */
export function RowArrows({ t, go }: { t: Home3Copy; go: (by: 1 | -1) => void }) {
  return (
    <div className="co3-feata">
      <button type="button" aria-label={t.features.prev} onClick={() => go(-1)}>
        <ArrowDown />
      </button>
      <button type="button" aria-label={t.features.next} onClick={() => go(1)}>
        <ArrowDown />
      </button>
    </div>
  );
}

/** What is inside, one row of cards with two arrows. The cards themselves are those of /how-it-works. */
export function Features({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const row = useRef<HTMLUListElement>(null);
  const cards = t.howPage.sections.flatMap((s) => [...s.cards]).sort((a, b) => ORDER.indexOf(a.pic) - ORDER.indexOf(b.pic));

  // Steps by the cards in view; past the last one it starts again, so an arrow always does something.
  const go = (by: 1 | -1) => {
    const el = row.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const n = Math.max(1, Math.floor((el.clientWidth + 1) / step));
    const max = el.scrollWidth - el.clientWidth;
    const at = Math.abs(el.scrollLeft);
    const to = by > 0 ? (at >= max - 4 ? 0 : Math.min(max, at + n * step)) : at <= 4 ? max : Math.max(0, at - n * step);
    slideTo(el, to, t.dir);
  };

  return (
    <section className="co3-ct co3-feat">
      <div className="co3-wrap co3-rv">
        <div className="co3-feath">
          <h2 className="co3-h2">
            <Rich text={t.howPage.h1} locale={locale} />
          </h2>
          <RowArrows t={t} go={go} />
        </div>
        <ul ref={row} tabIndex={0} aria-label={t.howPage.h1.replace(/<[^>]+>/g, "")}>
          {cards.map((c) => (
            <li key={c.pic} className="co3-hcard">
              <HowPic kind={c.pic} p={t.pic} shots={t.shots} />
              <div>
                <h3>
                  <Rich text={c.title} locale={locale} />
                </h3>
                <p>
                  <Rich text={c.text} locale={locale} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
