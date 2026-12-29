"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { Home3Copy } from "@/lib/home3-copy";
import type { Locale } from "@/lib/locale-path";
import { TOOLS } from "@/lib/tools-copy";
import { RowArrows, slideTo } from "./features";
import { Rich } from "./rich";

/** Tool after tool: what it is, which system it replaced, and how it looks in Coflow. */
export function Tools({ t, locale }: { t: Home3Copy; locale: Locale }) {
  const row = useRef<HTMLUListElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const tools = TOOLS[locale];

  const show = (i: number) => {
    const el = row.current;
    if (el) slideTo(el, ((i + tools.length) % tools.length) * el.clientWidth, t.dir);
  };
  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const i = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    if (i === at) return;
    setAt(i);
    // Keeps the current name in view on a phone, without moving the page.
    const bar = names.current;
    const b = bar?.children[i] as HTMLElement | undefined;
    if (bar && b) {
      const [r, c] = [bar.getBoundingClientRect(), b.getBoundingClientRect()];
      bar.scrollBy({ left: c.left + c.width / 2 - r.left - r.width / 2 });
    }
  };

  return (
    <section className="co3-ct co3-tools">
      <div className="co3-wrap co3-rv">
        <div className="co3-feath">
          <h2 className="co3-h2">
            <Rich text={t.howPage.h1} locale={locale} />
          </h2>
          <RowArrows t={t} go={(by) => show(at + by)} />
        </div>
        <div className="co3-tnames" ref={names}>
          {tools.map((x, i) => (
            <button key={x.id} type="button" aria-current={i === at} onClick={() => show(i)}>
              {x.name}
            </button>
          ))}
        </div>
        <ul ref={row} onScroll={onScroll} tabIndex={0} aria-label={t.howPage.h1.replace(/<[^>]+>/g, "")}>
          {tools.map((x) => (
            <li key={x.id}>
              <div className="co3-ttext">
                <h3>{x.name}</h3>
                {x.instead && (
                  <span className="co3-tinst">
                    {t.features.instead} <s lang="en">{x.instead}</s>
                  </span>
                )}
                <p>{x.text}</p>
              </div>
              <Image src={`/home/tools/${x.id}.webp`} alt={`${x.name} ${t.features.inside}`} width={1680} height={1050} sizes="(max-width:900px) 92vw, 800px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
