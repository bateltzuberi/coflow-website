import Link from "next/link";
import { InnerPage } from "@/components/home3/inner-page";
import { JsonLd, breadcrumbsJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { localizedPath } from "@/lib/locale-path";
import type { CompareLanding } from "@/lib/compare-landing";

export function CompareLandingPage({ page }: { page: CompareLanding }) {
  return (
    <InnerPage closing>
      <JsonLd data={webPageJsonLd(page.title, page.description, page.path, "en")} />
      <JsonLd data={breadcrumbsJsonLd([
        { name: "Home", path: "/" },
        { name: page.title, path: page.path },
      ], "en")} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <article className="co3-wrap co3-doc">
        <Link className="co3-eye" href="/en">Coflow</Link>
        <h1>{page.h1}</h1>
        <p className="co3-lede">{page.intro}</p>
        <div className="co3-prose">
          {page.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item.name}><b>{item.name}.</b> {item.text}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section>
            <h2>Questions</h2>
            {page.faqs.map((faq) => (
              <div key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </section>
          <aside aria-label="Related pages">
            <h2>Related pages</h2>
            <ul className="co3-rowlinks">
              {page.related.map((link) => (
                <li key={link.path}><Link href={localizedPath(link.path, "en")}>{link.label}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
    </InnerPage>
  );
}
