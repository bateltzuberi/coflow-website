import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/locale-path";
import { SOLUTION_SLUGS, GUIDE_SLUGS, getSolution, discoveryLabels } from "@/lib/discovery-content";
import { getGuide } from "@/lib/guide-content";

/** The two card groups of /guides and /solutions: what you can build, then the guides. */
export function DiscoveryLinks({ locale }: { locale: Locale }) {
  const t = discoveryLabels[locale];
  const groups = [
    { title: t.solutions, items: SOLUTION_SLUGS.map((slug) => ({ href: `/solutions/${slug}`, page: getSolution(slug, locale)! })) },
    { title: t.guides, items: GUIDE_SLUGS.map((slug) => ({ href: `/guides/${slug}`, page: getGuide(slug, locale)! })) },
  ];
  return groups.map((g) => (
    <section key={g.title} className="co3-wrap co3-ipsec">
      <h2>{g.title}</h2>
      <ul className="co3-ipcards">
        {g.items.map(({ href, page }) => (
          <li key={href} className="co3-ipcard co3-one">
            <h3>
              <Link href={localizedPath(href, locale)}>{page.title}</Link>
            </h3>
            <p>{page.description}</p>
          </li>
        ))}
      </ul>
    </section>
  ));
}
