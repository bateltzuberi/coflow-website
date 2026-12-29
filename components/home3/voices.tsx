import Image from "next/image";

import type { Locale } from "@/lib/locale-path";
import { VOICES, getVoicesCopy } from "@/lib/voices-copy";
import { Rich } from "./rich";

/** What customers wrote: the real screenshots in Hebrew, plain translated
 *  quotes in English. On a phone the row is swiped sideways. */
export function Voices({ locale }: { locale: Locale }) {
  const t = getVoicesCopy(locale);
  return (
    <section className="co3-voices">
      <div className="co3-wrap co3-rv">
        <h2 className="co3-h2">
          <Rich text={t.h} locale={locale} />
        </h2>
        {t.note && <p className="co3-vnote">{t.note}</p>}
        <ul tabIndex={0} aria-label={t.h.replace(/<[^>]+>/g, "")} className={locale === "he" ? "co3-vshots" : "co3-vquotes"}>
          {VOICES.map((v) => (
            <li key={v.id}>
              {locale === "he" ? (
                <Image src={`/voices/${v.id}.webp`} alt={v.he} width={v.width} height={v.height} sizes="(max-width:900px) 300px, 380px" />
              ) : (
                <blockquote>
                  “<Rich text={v.en} locale={locale} />”
                </blockquote>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
