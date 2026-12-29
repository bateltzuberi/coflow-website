"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { Locale } from "@/lib/locale-path";
import { freeSignupUrl } from "@/lib/plans";
import { VOICES, VOICE_COLUMNS, getVoicesCopy } from "@/lib/voices-copy";
import { Rich } from "./rich";

/** What customers wrote: the real screenshots in Hebrew, plain translated
 *  quotes in English. Three columns, each with its extra ones at the end; a
 *  button opens those (Hebrew only: English has just the first ones). On a phone all of them are one row, strongest first,
 *  swiped sideways, so there is no button. */
export function Voices({ signup, locale }: { signup: string; locale: Locale }) {
  const t = getVoicesCopy(locale);
  const [open, setOpen] = useState(false);
  const row = useRef<HTMLDivElement>(null);

  const item = (id: string, extra: boolean) => {
    const at = VOICES.findIndex((v) => v.id === id);
    const v = VOICES[at];
    return (
      <li key={id} tabIndex={-1} className={extra ? "co3-vextra" : undefined} style={{ order: at }}>
        {locale === "he" ? (
          <Image src={`/voices/${id}.webp`} alt={v.he} width={v.width} height={v.height} sizes="(max-width:900px) 300px, 380px" />
        ) : (
          <figure>
            <blockquote>
              “<Rich text={v.en} locale={locale} />”
            </blockquote>
            {v.by && <figcaption>{v.by}</figcaption>}
          </figure>
        )}
      </li>
    );
  };

  return (
    <section className="co3-voices">
      <div className="co3-wrap co3-rv">
        <h2 className="co3-h2">
          <Rich text={t.h} locale={locale} />
        </h2>
        {t.note && <p className="co3-vnote">{t.note}</p>}
        <div ref={row} className={`co3-vrow ${locale === "he" ? "co3-vshots" : "co3-vquotes"}${open ? " co3-vopen" : ""}`} role="group" tabIndex={0} aria-label={t.h.replace(/<[^>]+>/g, "")}>
          {VOICE_COLUMNS.map((c) => (
            <ul key={c.show[0]}>
              {c.show.map((id) => item(id, false))}
              {t.more && c.more.map((id) => item(id, true))}
            </ul>
          ))}
        </div>
        <div className="co3-togo">
          <a className="co3-signup" href={freeSignupUrl(locale)}>
            {signup}
          </a>
          {t.more && !open && (
            <button
              type="button"
              className="co3-vbtn"
              onClick={() => {
                setOpen(true);
                requestAnimationFrame(() => row.current?.querySelector<HTMLElement>(".co3-vextra")?.focus({ preventScroll: true }));
              }}
            >
              {t.more}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
