"use client";

import Image from "next/image";
import { useState } from "react";

import { RECEIPTS, type AboutCopy } from "@/lib/about-copy";
import type { Locale } from "@/lib/locale-path";
import { PageWindow } from "./page-window";

/** The systems she cancelled, each with the sum on its receipt; a click opens the whole receipt.
 *  The home page lists them without the receipts, to stay short. */
export function Cancelled({ m, locale, receipts = true }: { m: AboutCopy["money"]; locale: Locale; receipts?: boolean }) {
  const [at, setAt] = useState<string | null>(null);
  const full = at ? RECEIPTS[at] : undefined;
  const label = (name: string) => `${name === "Typeform" ? m.pricePage : m.receipt} ${name}`;
  return (
    <>
      <ul>
        {m.systems.map((s) => {
          const r = receipts ? RECEIPTS[s.name] : undefined;
          return (
            <li key={s.name}>
              {r && (
                <button type="button" aria-label={label(s.name)} onClick={() => setAt(s.name)}>
                  <Image src={r[0].replace(".webp", "-sum.webp")} alt="" width={720} height={480} sizes="(max-width:900px) 45vw, 230px" />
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
      <PageWindow page={at && full ? { title: label(at), alt: label(at), full } : null} close={m.close} onClose={() => setAt(null)} />
    </>
  );
}
