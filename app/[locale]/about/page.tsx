import Link from "next/link";
import { planCardHref } from "@/lib/site";
import { getLocale } from "@/lib/locale";
import { localizedPath } from "@/lib/locale-path";
import "../../home3.css";
import { MotionRoot } from "@/components/home3/motion-root";
import { Footer, ToTop, TopBar } from "@/components/home3/shell";
import { getHome3Copy } from "@/lib/home3-copy";
import { buildMetadata, JsonLd, webPageJsonLd, softwareApplicationJsonLd } from "@/lib/seo";

function copy(he: boolean) {
  return {
    title: he ? "מה זה קופלו" : "What is Coflow?",
    description: he ? "קופלו הוא מערכת אחת לעסק שמוכר ידע ושירותים: מוצרים, קורסים, דפי נחיתה, מיילים ולקוחות. 14 ימי ניסיון בחינם ו-0% עמלה על המכירות." : "Coflow is one system for a business that sells knowledge and services: offers, courses, landing pages, email and clients. 14 days free and 0% fee on your sales.",
    intro: he ? "קופלו הוא המקום שבו עסק שמוכר ידע ושירותים מנהל הכול: מוצרים, קורסים, דפי נחיתה, מיילים, לקוחות ותשלומים. במקום לחבר כמה כלים נפרדים, את עובדת במערכת אחת, והתשלום עובר בסליקה שלך." : "Coflow is where a business that sells knowledge and services runs everything: offers, courses, landing pages, email, clients and payments. Instead of connecting several separate tools, you work in one system, and payment goes through your own card processor.",
    who: he ? "קופלו מתאים למאמנות, ליועצות, ליוצרות קורסים ולבעלות מותג אישי שמוכרות ידע ושירותים אונליין: קורסים, ליווי, פגישות וסדנאות. הוא בנוי במיוחד לאישה שמנהלת את העסק לבד, בלי צוות." : "Coflow suits coaches, consultants, course creators and personal-brand owners who sell knowledge and services online: courses, coaching, appointments and workshops. It is built especially for a solo founder who runs the business without a team.",
    does: he ? "קופלו מחזיק את המוצרים והקורסים שלך, בונה דפי נחיתה וטפסים, שולח מיילים וסדרות מיילים, ומנהל את הפניות, העסקאות והלקוחות. הדפים והטפסים מובילים למוצר, והפרטים של כל מי שהשאירה פנייה נשמרים בניהול הלקוחות." : "Coflow holds your offers and courses, builds landing pages and forms, sends emails and email sequences, and manages enquiries, deals and clients. Pages and forms lead to the offer, and the details of everyone who enquired are kept in the CRM.",
    ai: he ? "מחברים את קופלו לקלוד או ל-ChatGPT וכותבים מה צריך. קופלו בונה בחשבון שלך טיוטה של דף, מייל, טופס או קורס, מתוך פרופיל המותג שלך. שום דבר לא מתפרסם ולא נשלח לפני שאישרת." : "Connect Coflow to Claude or ChatGPT and write what you need. Coflow builds a draft of a page, email, form or course in your account, from your brand profile. Nothing is published or sent before you approve it.",
    price: he ? "יש שלושה מסלולים: Freelancer ב-36 יורו לחודש, Online Business ב-59 יורו ו-Pro ב-99 יורו. כל מסלול מתחיל ב-14 ימי ניסיון בחינם, אפשר לבטל בכל זמן, וקופלו לא גובה עמלה על המכירות שלך (0%)." : "There are three plans: Freelancer at €36 a month, Online Business at €59 and Pro at €99. Every plan starts with a 14-day free trial, you can cancel any time, and Coflow takes no fee on your sales (0%).",
    company: he ? "קופלו מופעל על ידי SheBossIt (Cyprus) Ltd, חברה קפריסאית. המערכת עובדת בעברית ובאנגלית. פרטי החברה, ההתקשרות והשימוש במידע מופיעים במסמכים המשפטיים." : "Coflow is operated by SheBossIt (Cyprus) Ltd, a Cyprus company. The system works in Hebrew and English. Company, contact and data-use details are available in the legal documents.",
  };
}
export async function generateMetadata() {
  const locale = await getLocale(); const t = copy(locale === "he");
  return buildMetadata({ title: t.title, description: t.description, path: "/about", locale });
}
export default async function About() {
  const locale = await getLocale(); const he = locale === "he"; const t = copy(he);
  const h3 = getHome3Copy(locale);
  return <MotionRoot className="co3 co3-cq" lang={locale} dir={h3.dir}><span id="top" /><JsonLd data={webPageJsonLd(t.title, t.description, "/about", locale, "AboutPage")} /><JsonLd data={softwareApplicationJsonLd(locale)} />
    <div className="co3-glow" aria-hidden="true" /><TopBar t={h3} locale={locale} onHome={false} />
    <main className="co3-wrap py-16 md:py-24"><article className="max-w-3xl mx-auto">
      <h1 className="font-display text-[40px] md:text-[56px]">{t.title}</h1>
      <p className="mt-8 text-[20px] leading-relaxed text-ink-700">{t.intro}</p>
      <h2 className="mt-16 text-[28px] font-bold">{he ? "למי קופלו מתאים" : "Who Coflow is for"}</h2>
      <p className="mt-6 text-[18px] leading-relaxed text-ink-700">{t.who}</p>
      <h2 className="mt-16 text-[28px] font-bold">{he ? "מה קופלו עושה" : "What Coflow does"}</h2>
      <p className="mt-6 text-[18px] leading-relaxed text-ink-700">{t.does}</p>
      <h2 className="mt-16 text-[28px] font-bold">{he ? "בנייה עם AI" : "Building with AI"}</h2>
      <p className="mt-6 text-[18px] leading-relaxed text-ink-700">{t.ai}</p>
      <h2 className="mt-16 text-[28px] font-bold">{he ? "מסלולים ומחירים" : "Plans and prices"}</h2>
      <p className="mt-6 text-[18px] leading-relaxed text-ink-700">{t.price}</p>
      <Link className="btn btn-lime mt-8" href={planCardHref(locale)}>{he ? "להרשמה" : "Sign up"}</Link>
      <h2 className="mt-16 text-[28px] font-bold">{he ? "החברה" : "The company"}</h2>
      <p className="mt-6 text-[18px] leading-relaxed">{t.company}</p>
      <p className="mt-6"><a href="mailto:contact@shebossit.com" className="underline underline-offset-4">contact@shebossit.com</a></p>
      <ul className="mt-6 flex flex-wrap gap-6"><li><Link className="underline" href={localizedPath("/terms", locale)}>{he ? "תנאי שימוש" : "Terms of use"}</Link></li><li><Link className="underline" href={localizedPath("/privacy", locale)}>{he ? "מדיניות פרטיות" : "Privacy policy"}</Link></li><li><Link className="underline" href={localizedPath("/solutions", locale)}>{he ? "מה אפשר לבנות" : "What you can build"}</Link></li></ul>
    </article></main><Footer t={h3} locale={locale} /><ToTop t={h3} /></MotionRoot>;
}
