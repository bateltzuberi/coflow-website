import type { Locale } from "./locale-path";

/** One tool inside Coflow: what it is, what it replaced, and a real screenshot of it (public/home/tools, tools-en). */
export type Tool = { id: string; name: string; instead?: string; text: string };

// Both languages show the same twelve screens of Batel's own studio. In the English pictures the interface
// is Coflow's own English and her content is translated in the picture only.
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
  en: [
    { id: "tasks", name: "Task management", instead: "Asana", text: "Boards, dates and tasks, for you and your team." },
    { id: "mail", name: "Email marketing", instead: "ActiveCampaign", text: "Newsletters and email series that send themselves." },
    { id: "crm", name: "Leads and customers", instead: "ActiveCampaign", text: "Everyone who left their details, and where each conversation stands." },
    { id: "content", name: "Content board", text: "Everything going up this week, on every platform, on one board." },
    { id: "courses", name: "Online courses", instead: "Wix", text: "Upload your lessons and sell. Access opens after payment." },
    { id: "book", name: "Consulting calls", instead: "Calendly", text: "One page to pick a day and time, pay and book." },
    { id: "forms", name: "Forms and questionnaires", instead: "Typeform", text: "Sign-up forms, fit questionnaires, and every answer in one place." },
    { id: "auto", name: "Automations", instead: "Zapier", text: "Someone signs up, and the email, the list and the reminder happen on their own." },
    { id: "land", name: "Landing pages", text: "Sales pages, sign-up pages and a website, in your own design." },
    { id: "club", name: "Membership club", text: "A monthly membership, with a member area and content just for members." },
    { id: "podcast", name: "Podcast", instead: "Podbean", text: "Upload an episode, and it goes out to the podcast apps." },
    { id: "bio", name: "Link in bio page", instead: "Hopp", text: "One link in your bio, with everything you offer." },
  ],
};
