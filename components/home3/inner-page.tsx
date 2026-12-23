import type { ReactNode } from "react";
import { headers } from "next/headers";

import "@/app/home3.css";
import { getHome3Copy } from "@/lib/home3-copy";
import { getLocale } from "@/lib/locale";
import { PATH_HEADER } from "@/lib/locale-path";
import { MotionRoot } from "./motion-root";
import { Orb } from "./icons";
import { Rich } from "./rich";
import { Closing, Footer, ToTop, TopBar } from "./shell";

/**
 * Every inner page (guides, solutions, help centre, terms, privacy,
 * accessibility, 404): the home page's top bar, glow, footer and, where the page
 * sells, its closing section. Look: app/home3.css (co3-ip…).
 */
export async function InnerPage({ closing = false, children }: { closing?: boolean; children: ReactNode }) {
  const locale = await getLocale();
  const t = getHome3Copy(locale);
  // The address she is on, query included, so the other language opens the same page.
  const path = (await headers()).get(PATH_HEADER) ?? "/";
  return (
    <MotionRoot className="co3 co3-cq co3-ip" lang={locale} dir={t.dir}>
      <span id="top" />
      <div className="co3-glow" aria-hidden="true" />
      <TopBar t={t} locale={locale} onHome={false} />
      <main>
        {children}
        {closing && <Closing t={t} locale={locale} />}
      </main>
      <Footer t={t} locale={locale} path={path} />
      <ToTop t={t} />
    </MotionRoot>
  );
}

/** The centred opening of an index page. `h1` may hold <b>. */
export async function InnerHero({ eye, h1, sub, children }: { eye?: string; h1: string; sub?: string; children?: ReactNode }) {
  const locale = await getLocale();
  return (
    <section className="co3-wrap co3-hh co3-ab">
      <Orb className="co3-horb" />
      {eye && <span className="co3-eye">{eye}</span>}
      <h1>
        <Rich text={h1} locale={locale} />
      </h1>
      {sub && <p>{sub}</p>}
      {children}
    </section>
  );
}
