import { localizedPath } from "@/lib/locale-path";
import Link from "next/link";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { JsonLd, breadcrumbsJsonLd, buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/dictionary";
import { SITE } from "@/lib/site";
import { AcademySearch, type ApexSearchRow } from "@/components/academy-search";
import {
  academySide,
  articleSide,
  getAcademyPayload,
  totalQuestions,
} from "@/lib/academy";

// coflow.social/academy — the public help centre.
//
// It sits on the apex, not behind the app's login and not on a support
// subdomain, for three reasons: a person looking for an answer finds it on
// Google; a support reply can link it; and the authority it earns accrues to
// the domain the rest of the site is ranking on.
//
// The text comes from the product (lib/academy.ts). This page only frames it.

/** How many of an area's questions the index card shows before it hands over
 *  to the area page. */
const PREVIEW_QUESTIONS = 3;

export async function generateMetadata() {
  const locale = await getLocale();
  const t = getDict(locale).academy;
  return buildMetadata({ title: locale === "he" ? "האקדמיה של קופלו" : "Coflow Academy", description: t.heroSub, path: "/academy", locale });
}

export default async function AcademyIndexPage() {
  const locale = await getLocale();
  const t = getDict(locale).academy;
  const { areas, synonyms } = await getAcademyPayload();

  return (
    <InnerPage>
      <JsonLd
        data={breadcrumbsJsonLd([
          { name: "Home", path: "/" },
          { name: t.title, path: "/academy" },
        ], locale)}
      />
        {/* One question, the promise under it, search, and the size of the
            place: the visitor arrived with a question, not to admire a hero. */}
        <InnerHero h1={t.heroQuestion} sub={t.heroSub}>
              {areas.length > 0 && (
                <div className="co3-ipsearch"><AcademySearch
                  rows={areas.flatMap((area): ApexSearchRow[] =>
                    area.articles.map((article) => ({
                      q: articleSide(article, locale).q,
                      href: localizedPath(`/academy/${area.id}#${article.id}`, locale),
                      areaTitle: academySide(area, locale).title,
                    })),
                  )}
                  synonyms={synonyms}
                  placeholder={t.searchPlaceholder}
                  label={t.searchLabel}
                  noResults={t.searchNoResults}
                  noResultsHint={t.searchNoResultsHint}
                /></div>
              )}
              {areas.length > 0 && (
                <p className="co3-ipcount">
                  {t.countLine
                    .replace("{areas}", String(areas.length))
                    .replace("{questions}", String(totalQuestions(areas)))}
                </p>
              )}
        </InnerHero>

        <section className="co3-wrap co3-ipsec">
            {areas.length === 0 ? (
              <div className="co3-ipask">
                <h2>{t.emptyTitle}</h2>
                <p>{t.emptyBody}</p>
                <a className="co3-ipbtn" href={SITE.studioAppUrl}>
                  {t.ctaButton}
                </a>
              </div>
            ) : (
              <>
                <h2>
                  {t.areasTitle}
                </h2>
                <div className="co3-ipcards">
                  {areas.map((area) => {
                    const side = academySide(area, locale);
                    return (
                      <div
                        key={area.id}
                        className="co3-ipcard"
                      >
                        <div className="co3-iphead">
                          <span
                            aria-hidden
                            style={{ background: area.color ?? "var(--color-line)" }}
                          />
                          <h3>
                            <Link href={localizedPath(`/academy/${area.id}`, locale)}>{side.title}</Link>
                          </h3>
                        </div>
                        <p>
                          {side.blurb}
                        </p>
                        {/* Questions are listed, not hidden behind the card: they
                            are what a person is searching for, and they are the
                            internal links that make the area pages findable. Only
                            the first few, though — fourteen full lists turn the
                            index into a ten-screen page nobody reads to the end. */}
                        <ul className="co3-iplinks">
                          {area.articles.slice(0, PREVIEW_QUESTIONS).map((article) => (
                            <li key={article.id}>
                              <Link
                                href={localizedPath(`/academy/${area.id}#${article.id}`, locale)}
                              >
                                {articleSide(article, locale).q}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={localizedPath(`/academy/${area.id}`, locale)}
                          className="co3-ipmore"
                        >
                          {t.questionsCount.replace("{n}", String(area.articles.length))} {locale === "he" ? "←" : "→"}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
        </section>

        {areas.length > 0 && (
          <section className="co3-wrap co3-ipsec">
              <div className="co3-ipask">
                <h2>{t.ctaTitle}</h2>
                <p>{t.ctaBody}</p>
                <a className="co3-ipbtn" href={SITE.studioAppUrl}>
                  {t.ctaButton}
                </a>
              </div>
          </section>
        )}
    </InnerPage>
  );
}
