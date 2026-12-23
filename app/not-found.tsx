import Link from "next/link";
import { planCardHref } from "@/lib/site";
import { localizedPath } from "@/lib/locale-path";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { getLocale } from "@/lib/locale";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Bilingual, in the site's look, and linking only to pages that exist (it used
// to send people to /#waitlist and /vs/planable, neither of which does).
const COPY = {
  he: { title: "את העמוד הזה לא מצאנו", sub: "אולי הוא עבר מקום, ואולי לא היה כאן אף פעם.", home: "לדף הבית", join: "להרשמה" },
  en: { title: "We couldn't find that page", sub: "It may have moved, or never existed.", home: "Back home", join: "Sign up" },
} as const;

export default async function NotFound() {
  const locale = await getLocale();
  const t = COPY[locale];
  return (
    <InnerPage>
      <InnerHero eye="404" h1={t.title} sub={t.sub}>
        <div className="co3-ipbtns">
          <Link href={localizedPath("/", locale)} className="co3-ipbtn">{t.home}</Link>
          <Link href={planCardHref(locale)} className="co3-ipbtn co3-quiet">{t.join}</Link>
        </div>
      </InnerHero>
    </InnerPage>
  );
}
