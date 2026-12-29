"use client";

import Image from "next/image";
import { useRef } from "react";

import type { Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { TOOLS } from "@/lib/tools-copy";
import { HowPic } from "./how-pics";
import { ArrowDown } from "./icons";
import { Rich } from "./rich";

// The cards of /how-it-works, in the order she listed them for the home page.
const ORDER = ["crm", "mail", "content", "forms", "book", "land", "course", "club", "pay", "auto", "trig", "blog", "ins"];

/**
 * What is inside, one row of cards with two arrows. The card is that of /how-it-works; where there are
 * screenshots (tools-copy.ts) it shows them, with the system each one replaces.
 */
export function Features({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const row = useRef<HTMLUListElement>(null);
  const tools = TOOLS[locale].map((x) => ({
    id: x.id,
    title: x.name,
    instead: x.instead,
    text: x.text,
    pic: <Image src={`/home/tools/${x.id}.webp`} alt="" width={960} height={640} sizes="(max-width:620px) 84vw, 360px" />,
  }));
  const cards = tools.length
    ? tools
    : t.howPage.sections
        .flatMap((s) => [...s.cards])
        .sort((a, b) => ORDER.indexOf(a.pic) - ORDER.indexOf(b.pic))
        .map((c) => ({ id: c.pic, title: c.title, instead: undefined, text: c.text, pic: <HowPic kind={c.pic} p={t.pic} shots={t.shots} /> }));

  // Steps by the cards in view; past the last one it starts again, so an arrow always does something.
  const go = (by: 1 | -1) => {
    const el = row.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    const step = card.getBoundingClientRect().width + gap;
    const n = Math.max(1, Math.floor((el.clientWidth + gap + 1) / step));
    const max = el.scrollWidth - el.clientWidth;
    const at = Math.abs(el.scrollLeft);
    const to = by > 0 ? (at >= max - 4 ? 0 : Math.min(max, at + n * step)) : at <= 4 ? max : Math.max(0, at - n * step);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: t.dir === "rtl" ? -to : to, behavior: still ? "auto" : "smooth" });
  };

  return (
    <section className="co3-ct co3-feat">
      <div className="co3-wrap co3-rv">
        <div className="co3-feath">
          <h2 className="co3-h2">
            <Rich text={t.howPage.featuresH} locale={locale} />
          </h2>
          <div className="co3-feata">
            <button type="button" aria-label={t.features.prev} onClick={() => go(-1)}>
              <ArrowDown />
            </button>
            <button type="button" aria-label={t.features.next} onClick={() => go(1)}>
              <ArrowDown />
            </button>
          </div>
        </div>
        <ul ref={row} tabIndex={0} aria-label={t.howPage.featuresH.replace(/<[^>]+>/g, "")}>
          {cards.map((c) => (
            <li key={c.id} className="co3-hcard">
              {c.pic}
              <div>
                <h3>
                  <Rich text={c.title} locale={locale} />
                </h3>
                {c.instead && (
                  <span className="co3-inst">
                    ({t.features.instead} <span lang="en">{c.instead}</span>)
                  </span>
                )}
                <p>
                  <Rich text={c.text} locale={locale} />
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="co3-togo">
          <a className="co3-signup" href="#plans">
            {t.plans.go}
          </a>
        </div>
      </div>
    </section>
  );
}
