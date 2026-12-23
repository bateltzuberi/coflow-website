import { getLocale } from "@/lib/locale";
import { DiscoveryLinks } from "@/components/discovery-links";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  return buildMetadata({ title: locale === "he" ? "קורסים, משפכים ו-CRM עם AI" : "Courses, funnels and CRM with AI", description: locale === "he" ? "הכירי את הפתרונות של קופלו: קורסים דיגיטליים, משפכים, ניהול לקוחות וניהול מותג עם AI." : "Explore Coflow: digital courses, sales funnels, CRM and AI brand management.", path: "/solutions", locale });
}
export default async function Solutions() {
  const locale = await getLocale();
  return (
    <InnerPage closing>
      <InnerHero h1={locale === "he" ? "העסק שלך <b>בקופלו</b>" : "Your business <b>in Coflow</b>"} />
      <DiscoveryLinks locale={locale} />
    </InnerPage>
  );
}
