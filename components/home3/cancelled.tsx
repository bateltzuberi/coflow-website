"use client";

import Image from "next/image";
import { useState } from "react";

import { RECEIPTS, type AboutCopy } from "@/lib/about-copy";
import type { Locale } from "@/lib/locale-path";
import { PageWindow } from "./page-window";

/** The systems she cancelled, each with its receipt; a click opens the receipt. */
export function Cancelled({ m, locale }: { m: AboutCopy["money"]; locale: Locale }) {
  const [at, setAt] = useState<string | null>(null);
  const full = at ? RECEIPTS[at] : undefined;
  return (
    <>
      <ul>
        {m.systems.map((s) => {
          const r = RECEIPTS[s.name];
          return (
            <li key={s.name}>
              {r && (
                <button type="button" aria-label={`${m.receipt} ${s.name}`} onClick={() => setAt(s.name)}>
                  <Image src={r[0]} alt="" width={r[1]} height={r[2]} sizes="(max-width:900px) 45vw, 230px" />
                </button>
              )}
              <s lang="en" className="en">
                {s.name}
              </s>
              <span>{s.use}</span>
              <b>{locale === "he" ? `€${s.price} לחודש` : `€${s.price} a month`}</b>
            </li>
          );
        })}
      </ul>
      <PageWindow page={at && full ? { title: `${m.receipt} ${at}`, alt: `${m.receipt} ${at}`, full } : null} close={m.close} onClose={() => setAt(null)} />
    </>
  );
}
