import { getLocale } from "@/lib/locale";
import { DiscoveryLinks } from "@/components/discovery-links";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { buildMetadata } from "@/lib/seo";

// The one page that explains what can be built in Coflow and how to choose,
// in the home page's design. The home page holds none of this.

export async function generateMetadata() {
  const locale = await getLocale();
  return buildMetadata({ title: locale === "he" ? "מדריכים לקורסים דיגיטליים, דפי נחיתה ומשפכים" : "Course and funnel guides", description: locale === "he" ? "מדריכים מעשיים: מערכת לבניית קורסים דיגיטליים, פלטפורמה למכירת קורסים, מערכת ניהול עסק מבוססת AI, דף נחיתה לקורס ומשפך מכירה." : "Practical guides: a system for building digital courses, a platform for selling courses, an AI business management system, a course landing page and a sales funnel.", path: "/guides", locale });
}

export default async function Guides() {
  const locale = await getLocale();
  const he = locale === "he";
  return (
    <InnerPage closing>
      <InnerHero
        h1={he ? "מדריכים <b>לעסק הדיגיטלי שלך</b>" : "Guides for your <b>digital business</b>"}
        sub={he ? "קופלו היא מערכת לניהול מותג עם AI. המוצרים, הקורסים, הדפים, הפניות והלקוחות שלך נמצאים באותה סביבת עבודה." : "Coflow is an AI brand-management system. Your offers, courses, pages, enquiries and clients share one workspace."}
      />
      <DiscoveryLinks locale={locale} />
    </InnerPage>
  );
}
