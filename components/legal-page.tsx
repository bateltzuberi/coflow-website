import { InnerPage } from "./home3/inner-page";
import { getLocale } from "@/lib/locale";
import { LEGAL } from "@/lib/legal-content";
import { ACCESSIBILITY_STATEMENT } from "@/lib/accessibility-statement";

/** The terms of use / privacy policy / accessibility statement, in the reader's language, in the site's look. */
export async function LegalPage({ doc }: { doc: "terms" | "privacy" | "accessibility" }) {
  const locale = (await getLocale()) === "en" ? "en" : "he";
  const d = doc === "accessibility" ? ACCESSIBILITY_STATEMENT[locale] : LEGAL[doc][locale];
  return (
    <InnerPage>
      <article className="co3-wrap co3-doc">
        <h1>{d.title}</h1>
        <p className="co3-date">{d.updated}</p>
        <div className="co3-prose">
            {d.blocks.map((b, i) => {
              if (b.t === "h2")
                return (
                  <h2 key={i}>
                    {b.x}
                  </h2>
                );
              if (b.t === "h3")
                return (
                  <h3 key={i}>
                    {b.x}
                  </h3>
                );
              if (b.t === "ul")
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              if (b.t === "cookieSettings")
                return (
                  <p key={i}>
                    {b.lead}{" "}
                    <a
                      href="https://studio.coflow.social/cookies"
                    >
                      {b.link}
                    </a>
                  </p>
                );
              if (b.t === "table")
                return (
                  <div key={i} className="co3-tbl" tabIndex={0} role="region" aria-label={b.head.join(", ")}>
                    <table>
                      <thead>
                        <tr>
                          {b.head.map((h) => (
                            <th key={h}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((c, j) => (
                              <td key={j}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              return (
                <p key={i}>
                  {"label" in b && b.label ? <b>{b.label}: </b> : null}
                  {"link" in b && b.link && b.x.includes(b.link.text) ? (
                    <>
                      {b.x.slice(0, b.x.indexOf(b.link.text))}
                      <a href={b.link.href}>
                        {b.link.text}
                      </a>
                      {b.x.slice(b.x.indexOf(b.link.text) + b.link.text.length)}
                    </>
                  ) : (
                    b.x
                  )}
                </p>
              );
            })}
        </div>
      </article>
    </InnerPage>
  );
}
