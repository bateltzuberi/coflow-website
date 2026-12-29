import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/lib/site";
import { languageSwitchPath, localizedPath, type Locale } from "@/lib/locale-path";
import type { Home3Copy } from "@/lib/home3-copy";
import { freeSignupUrl } from "@/lib/plans";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ArrowUp } from "./icons";
import { PhoneMenu } from "./phone-menu";
import { Rich } from "./rich";

/** Where "how it works" goes: its own page, in the page's language. */
export const howHref = (locale: Locale) => localizedPath("/how-it-works", locale);

/** `current` marks the page she is on, when it is in the menu. */
export function TopBar({ t, locale, current }: { t: Home3Copy; locale: Locale; current?: "how" | "plans" | "about" }) {
  const home = localizedPath("/", locale);
  // Guides and the help centre join once Batel has gone over them; terms and privacy belong in the footer.
  const menu = [
    { href: howHref(locale), label: t.nav.how },
    { href: localizedPath("/about", locale), label: t.nav.about },
    { href: `/${locale}/blog`, label: locale === "he" ? "בלוג" : "Blog" },
  ];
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
          <a href={localizedPath("/about", locale)} aria-current={current === "about" ? "page" : undefined} className="co3-sbhow">
            {t.nav.about}
          </a>
          <Link href={`/${locale}/blog`}>{locale === "he" ? "בלוג" : "Blog"}</Link>
          <a href={`${SITE.studioAppUrl}/login?lang=${locale}`} className="co3-sblogin">
            <span className="co3-sbwide">{t.nav.login}</span>
            <span className="co3-sbshort">{t.nav.loginShort}</span>
          </a>
          <LocaleSwitcher locale={locale} className="co3-sblang" />
          <PhoneMenu links={menu} open={t.nav.menu} close={t.nav.close} />
        </nav>
      </div>
    </header>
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

/** The closing section of the inner pages: the free sign-up again, then the footer. */
export function Closing({ t, locale }: { t: Home3Copy; locale: Locale }) {
  return (
    <section className="co3-close">
      <div className="co3-glow co3-glow-fill" aria-hidden="true" />
      <div className="co3-wrap co3-rv co3-rel">
        <h2 className="co3-h2">
          <Rich text={t.how.h} locale={locale} />
        </h2>
        <a className="co3-signup" href={freeSignupUrl(locale)}>
          {t.hero.signup}
        </a>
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
          <Link href={`/${locale}/blog`}>{locale === "he" ? "בלוג" : "Blog"}</Link>
          <a href={languageSwitchPath(path, other)} lang={other} hrefLang={other}>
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
