import { localizedPath } from "@/lib/locale-path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { InnerPage } from "@/components/home3/inner-page";
import { JsonLd, breadcrumbsJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/dictionary";
import { SITE } from "@/lib/site";
import { AcademyShotFigure } from "@/components/academy-shot";
import {
  academyLinkHref,
  academySide,
  articleSide,
  getAcademyArea,
  getAcademyAreas,
} from "@/lib/academy";

// coflow.social/academy/<area> — one area, every question answered in full.
//
// Nothing is collapsed here, unlike the in-app version. A stranger reading this
// page is not scanning a list of their own questions; they arrived on one
// question from a search result and want the answer visible, and a crawler
// should see the text rather than a closed accordion. The FAQPage JSON-LD is
// what can put these answers into the search result itself.

export async function generateStaticParams() {
  const areas = await getAcademyAreas();
  return areas.map((a) => ({ area: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: areaId } = await params;
  const area = await getAcademyArea(areaId);
  const locale = await getLocale();
  if (!area) return buildMetadata({ title: locale === "he" ? "האקדמיה של קופלו" : "Coflow Academy", description: "", path: "/academy", noindex: true, locale });
  const side = academySide(area, locale);
  // English meta stays global; the Hebrew blurb is unchanged. The visible
  // academy card still uses the product's own wording.
  const description = locale === "en" && area.id === "newsletter"
    ? "Lists, importing an existing audience, sender address and sending."
    : side.blurb;
  return buildMetadata({
    title: `${side.title} · ${locale === "he" ? "האקדמיה של קופלו" : "Coflow Academy"}`,
    description,
    path: `/academy/${area.id}`,
    locale,
  });
}

export default async function AcademyAreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area: areaId } = await params;
  const area = await getAcademyArea(areaId);
  if (!area) notFound();

  const locale = await getLocale();
  const t = getDict(locale).academy;
  const side = academySide(area, locale);

  return (
    <InnerPage>
      <JsonLd
        data={breadcrumbsJsonLd([
          { name: "Home", path: "/" },
          { name: "Coflow Academy", path: "/academy" },
          { name: side.title, path: `/academy/${area.id}` },
        ], locale)}
      />
      <JsonLd
        data={faqJsonLd(
          area.articles.map((article) => ({
            q: articleSide(article, locale).q,
            a: articleSide(article, locale).a.join(" "),
          })),
        )}
      />
        <section className="co3-wrap co3-doc">
              <Link href={localizedPath("/academy", locale)} className="co3-eye">
                {t.backToIndex}
              </Link>
              <h1>{side.title}</h1>
              <p className="co3-lede">{side.intro}</p>

              {/* A table of contents, so a long page is still navigable and every
                  answer has an internal link pointing at it. */}
              <nav className="co3-iptoc" aria-label={t.inThisArea}>
                <span className="co3-eye">{t.inThisArea}</span>
                <ul className="co3-iplinks">
                  {area.articles.map((article) => (
                    <li key={article.id}>
                      <a
                        href={`#${article.id}`}
                      >
                        {articleSide(article, locale).q}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

            <div className="co3-prose">
              {area.articles.map((article) => {
                const a = articleSide(article, locale);
                return (
                  <article key={article.id} id={article.id} >
                    <h2>
                      {a.q}
                    </h2>
                    {article.asked && (
                      <p className="co3-small">{t.askedBadge}</p>
                    )}
                    {a.a.map((paragraph, i) => (
                      <p
                        key={i}
                      >
                        {paragraph}
                      </p>
                    ))}
                    {a.steps && a.steps.length > 0 && (
                      <ol className="co3-steplist">
                        {a.steps.map((step, k) => (
                          <li key={k}>
                            <span
                              aria-hidden
                              className="co3-sn"
                            >
                              {k + 1}
                            </span>
                            <span className="min-w-0">
                              <span className="block">
                                {step.text}
                              </span>
                              {step.link && (
                                <a
                                  href={academyLinkHref(step.link.href)}
                                >
                                  {step.link.label} {locale === "he" ? "←" : "→"}
                                </a>
                              )}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {a.shots?.map((shot) => (
                      <AcademyShotFigure key={shot.src} shot={shot} />
                    ))}
                    {a.links && a.links.length > 0 && (
                      <div className="co3-ipbtns">
                        {a.links.map((link) => (
                          <a
                            key={link.href}
                            href={academyLinkHref(link.href)}
                            className="co3-ipbtn co3-quiet"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
        </section>

        <section className="co3-wrap co3-ipsec">
            <div className="co3-ipask">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaBody}</p>
              <a className="co3-ipbtn" href={SITE.studioAppUrl}>
                {t.ctaButton}
              </a>
            </div>
        </section>
    </InnerPage>
  );
}
