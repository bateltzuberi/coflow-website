import Link from "next/link";
import { InnerPage } from "./home3/inner-page";
import { JsonLd, breadcrumbsJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { localizedPath, type Locale } from "@/lib/locale-path";
import { discoveryLabels, SOLUTION_SLUGS, getSolution, type DiscoveryPage as PageCopy } from "@/lib/discovery-content";
import type { GuidePage } from "@/lib/guide-content";

export function DiscoveryPage({ page, path, locale, guide = false }: {
  page: PageCopy | GuidePage; path: string; locale: Locale; guide?: boolean;
}) {
  const t = discoveryLabels[locale];
  const extras = page as GuidePage;
  return <InnerPage closing>
    <JsonLd data={webPageJsonLd(page.title, page.description, path, locale)} />
    <JsonLd data={breadcrumbsJsonLd([
      { name: t.home, path: "/" },
      { name: guide ? t.guides : t.solutions, path: guide ? "/guides" : "/solutions" },
      { name: page.title, path },
    ], locale)} />
    <JsonLd data={faqJsonLd(page.faqs)} />
      <article className="co3-wrap co3-doc">
        <Link className="co3-eye" href={localizedPath("/guides", locale)}>{guide ? t.guides : t.solutions}</Link>
        <h1>{page.title}</h1>
        <p className="co3-lede">{page.intro}</p>
        <div className="co3-prose">
        {page.sections.map(section => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.steps && <ol>{section.steps.map(step => <li key={step}>{step}</li>)}</ol>}
          {section.links && <ul className="co3-rowlinks">{section.links.map(l => <li key={l.path}><Link href={localizedPath(l.path, locale)}>{l.label}</Link></li>)}</ul>}
        </section>)}
        {extras.comparison && <section>
          <h2>{locale === "he" ? "המערכות לפי תהליך העבודה" : "Platforms by workflow"}</h2>
          <div className="co3-tbl" tabIndex={0} role="region" aria-label={locale === "he" ? "השוואת מערכות" : "Platform comparison"}>
            <table>
              <thead><tr>{(locale === "he" ? ["מערכת", "הכיוון", "מה לבדוק"] : ["Platform", "Focus", "What to check"]).map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
              <tbody>{extras.comparison.map(row => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.focus}</td><td>{row.check}</td></tr>)}</tbody>
            </table>
          </div>
        </section>}
        {extras.sources && <section>
          <p className="co3-small">{locale === "he" ? "נבדק ב-9.10.2026 לפי עמודי המוצרים הרשמיים. השורה על קופלו עודכנה ב-25.11.2026. תנאים ויכולות עשויים להשתנות." : "Checked on 9 October 2026 against official product pages. The Coflow row was updated on 25 November 2026. Terms and capabilities may change."}</p>
          <ul className="co3-rowlinks">{extras.sources.map(source => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
        </section>}
        <section>
          <h2>{t.faq}</h2>
          <div>{page.faqs.map(f => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </section>
        {page.academy && <p><Link href={localizedPath(`/academy/${page.academy}`, locale)}>{t.academy}</Link></p>}
        <aside aria-label={t.related}>
          <h2>{t.related}</h2>
          <ul className="co3-rowlinks">{SOLUTION_SLUGS.filter(slug => path !== `/solutions/${slug}`).map(slug => <li key={slug}><Link href={localizedPath(`/solutions/${slug}`, locale)}>{getSolution(slug, locale)!.title}</Link></li>)}</ul>
        </aside>
        </div>
      </article>
  </InnerPage>;
}
