import type { Locale } from "./locale-path";

/** One tool inside Coflow: what it is, what it replaced, and a real screenshot of it (public/home/tools). */
export type Tool = { id: string; name: string; instead?: string; text: string };

// The screenshots are of the Hebrew studio, so English has none yet and keeps the cards of /how-it-works.
// "instead" only names systems Batel really cancelled (about-copy.ts).
export const TOOLS: Record<Locale, Tool[]> = {
  he: [
    { id: "tasks", name: "ניהול משימות", instead: "Asana", text: "לוחות, תאריכים ומשימות, שלך ושל הצוות." },
    { id: "mail", name: "דיוור", instead: "ActiveCampaign", text: "ניוזלטרים וסדרות מיילים שיוצאות לבד." },
    { id: "crm", name: "לידים ולקוחות", instead: "ActiveCampaign", text: "כל מי שהשאירו פרטים, ובאיזה שלב כל שיחה." },
    { id: "content", name: "לוח תוכן", text: "כל מה שעולה השבוע, בכל הרשתות, על לוח אחד." },
    { id: "courses", name: "קורסים דיגיטליים", instead: "Wix", text: "מעלים שיעורים ומוכרים. הגישה נפתחת אחרי התשלום." },
    { id: "book", name: "שיחות ייעוץ", instead: "Calendly", text: "דף שבו בוחרים יום ושעה, משלמים וקובעים." },
    { id: "forms", name: "טפסים ושאלונים", instead: "Typeform", text: "שאלון הרשמה, שאלון התאמה, וכל התשובות במקום אחד." },
    { id: "auto", name: "אוטומציות", instead: "Zapier", text: "מישהו נרשם, והמייל, הרשימה והתזכורת קורים לבד." },
    { id: "land", name: "דפי נחיתה", text: "דפי מכירה, דפי הרשמה ואתר, בעיצוב שלך." },
    { id: "club", name: "מועדון", text: "מנוי חודשי, עם אזור אישי ותוכן לחברות המועדון." },
    { id: "podcast", name: "פודקאסט", instead: "Podbean", text: "מעלים פרק, והוא יוצא לאפליקציות הפודקאסטים." },
    { id: "bio", name: "עמוד קישורים לביו", instead: "Hopp", text: "קישור אחד לביו, עם כל מה שיש לך להציע." },
  ],
  en: [],
};
