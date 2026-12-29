import Image from "next/image";

import { SITE } from "@/lib/site";
import { localizedPath, type Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ArrowUp, PickIcon } from "./icons";
import { Rich } from "./rich";

/** Where "how it works" goes: its own page, in the page's language. */
export const howHref = (locale: Locale) => localizedPath("/how-it-works", locale);

/**
 * A start card's address: Studio's onboarding that builds the first thing
 * (studio.coflow.social/build), with what she picked. Sign-up without a build
 * stays on /join (Batel, 2026-12-21).
 */
export function buildHref(locale: Locale, choice: string) {
  return `${SITE.studioAppUrl}/build?choice=${encodeURIComponent(choice)}&lang=${locale}`;
}

/** `current` marks the page she is on, when it is in the menu. */
export function TopBar({ t, locale, current }: { t: Home3Copy; locale: Locale; current?: "how" | "plans" }) {
  const home = localizedPath("/", locale);
  return (
    <header className="co3-sbar">
      <div className="co3-sbin">
        <a href={home} aria-label={t.homeLabel} className="co3-sblogo">
          <Image src="/brand/coflow-wordmark-blue.png" alt="coflow" width={105} height={24} priority />
        </a>
        <nav className="co3-sbnav">
          <a href={howHref(locale)} aria-current={current === "how" ? "page" : undefined} className="co3-sbhow">
            {t.nav.how}
          </a>
          <a href={localizedPath("/pricing", locale)} aria-current={current === "plans" ? "page" : undefined}>
            {t.nav.plans}
          </a>
          <a href={`${SITE.studioAppUrl}/login?lang=${locale}`} className="co3-sblogin">
            <span className="co3-sbwide">{t.nav.login}</span>
            <span className="co3-sbshort">{t.nav.loginShort}</span>
          </a>
          <LocaleSwitcher locale={locale} className="co3-sblang" />
        </nav>
      </div>
    </header>
  );
}

export function Picks({ t, locale }: { t: Home3Copy; locale: Locale }) {
  return (
    <div className="co3-picks">
      {t.picks.map((p) => (
        <a key={p.choice} className="co3-go" href={buildHref(locale, p.choice)}>
          <span className="co3-ic" aria-hidden="true">
            <PickIcon name={p.icon as "gift" | "mail" | "compass"} />
          </span>
          <span>
            <b>{p.title}</b>
            <small>{p.sub}</small>
          </span>
          <span className="co3-ar" aria-hidden="true">
            {t.arrow}
          </span>
        </a>
      ))}
    </div>
  );
}

/** What signing up asks of her: under the closing section. */
export function Terms({ t }: { t: Home3Copy }) {
  return (
    <p className="co3-trial">
      {t.terms.map((x, i) => (
        <span key={x}>{i === 0 ? <b>{x}</b> : x}</span>
      ))}
    </p>
  );
}

/** The closing section of the inner pages: asks again, then the footer. */
export function Closing({ t, locale }: { t: Home3Copy; locale: Locale }) {
  return (
    <section className="co3-close">
      <div className="co3-glow co3-glow-fill" aria-hidden="true" />
      <div className="co3-wrap co3-rv co3-rel">
        <h2 className="co3-h2">
          <Rich text={t.close.h} locale={locale} />
        </h2>
        <Picks t={t} locale={locale} />
        <Terms t={t} />
      </div>
    </section>
  );
}

/** `path` is the page she is on, so the other language opens the same page. */
export function Footer({ t, locale, path = "/" }: { t: Home3Copy; locale: Locale; path?: string }) {
  const other: Locale = locale === "he" ? "en" : "he";
  return (
    <footer className="co3-foot">
      <div className="co3-wrap co3-footin">
        <Image src="/brand/coflow-wordmark-blue.png" alt="coflow" width={79} height={18} />
        <nav>
          {t.footer.map((l) => (
            <a key={l.href} href={l.href === "#how" ? howHref(locale) : localizedPath(l.href, locale)}>
              {l.label}
            </a>
          ))}
          <a href={localizedPath(path, other)} lang={other} hrefLang={other}>
            {t.otherLang.label}
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function ToTop({ t }: { t: Home3Copy }) {
  return (
    <a className="co3-totop" href="#top" aria-label={t.toTop}>
      <ArrowUp />
    </a>
  );
}
