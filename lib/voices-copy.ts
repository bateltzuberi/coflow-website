import type { Locale } from "@/lib/locale-path";

// What customers wrote to Batel about Coflow (she sent the screenshots, 2026-12-29).
// Hebrew shows the real screenshots (public/voices): name, picture and phone number
// blurred, the strongest sentence marked. English shows plain quotes that say they are
// translated: never chat bubbles, which would pass for a screenshot (owner, 2026-12-29).
// `by` is the name and work under an English quote, only as Batel gave them (2026-12-29).
// The words are theirs: never improve them, never add one nobody wrote.
export const VOICES: { id: string; width: number; height: number; he: string; en: string; by?: string }[] = [
  {
    id: "dream", width: 1069, height: 645,
    he: "היה מהמם ואני ממש מתרגשת להתחיל לבנות הכל בקופלו. אני לא חושבת שאת בעצמך מבינה מה עשית כאן. הפלטפורמה הזו זה החלום הרטוב שלי. מעבר לזה שנמאס לי לשלם על 700 כלים ואתרים שגם ככה לא מתממשקים אחד עם השני, יותר מזה זה הסדר שהכל במקום אחד זה ליטרלי החלום שלי.",
    en: "I'm sick of paying for 700 tools and sites that don't even talk to each other. <b>Having everything in one place is literally my dream.</b>",
    by: "Asia, business consultant",
  },
  {
    id: "ten", width: 1289, height: 752,
    he: "זו המערכת הכי מושלמת שיצרו לעצמאיות ויוצרות תוכן, וזה חייב להפוך להיות בינלאומי! אני פחות מ-10 דק בה והתאהבתי. חסר לכן אם אי פעם תורידו אותה. מוכנה להיות שגרירה בכיף.",
    en: "<b>The most perfect system ever made for freelancers and content creators.</b> Less than 10 minutes in and I'm in love.",
  },
  {
    id: "dreamcome", width: 1290, height: 280,
    he: "ואגב זה פשוט מדהים מה שבנית. מטורף, פשוט התגשמות חלום זה שהכל מרוכז במקום אחד.",
    en: "What you built is just amazing. <b>It's a dream come true, having everything in one place.</b>",
  },
  {
    id: "focus", width: 1031, height: 795,
    he: "אבל תדעי שזה ממש עושה לי סדר ומפקס אותי. אני אשת מקצוע מטורפת, אבל עסק וכל המשמעויות שלו הן מאמץ בשבילי. ובמוח סופר יצירתי, של מלא יצירה ורעיונות. הפלטפורמה הזאת שאליה הכל מתרכז, ויש עוד החזקה לכל הפלטפורמות השונות. ומרכז רעיונות וכיוון שמכוון להצעות. ממש עוזר לי.",
    en: "<b>It really keeps me organized and focused.</b> I'm brilliant at what I do, but running a business and everything that comes with it is hard work for me.",
    by: "Dana, psychotherapist",
  },
  {
    id: "snob", width: 1289, height: 336,
    he: "אמרתי את זה כבר ואני גם אומרת את זה עכשיו: בתור סנובית מערכות טכנולוגית ששום דבר לא מספיק בשבילה ושום מערכת לא טובה דיה, סופסוף בנית את מערכת חלומותי. מי שעוד לא הצטרפה פראיירית.",
    en: "I'm a tech snob, and no system is ever good enough for me. <b>You finally built the system of my dreams.</b>",
    by: "Noga, interior designer",
  },
  {
    id: "every", width: 1289, height: 288,
    he: "בא לי לצרוח שכל בעלת עסק צריכה את זה דחוף. איפה צועקים?",
    en: "I want to scream that <b>every business owner needs this, urgently.</b> Where do I shout it?",
    by: "Lior Ben Naftali, social media manager",
  },
  {
    id: "days", width: 1290, height: 980,
    he: "לא תקשיבי את לא נורמלית, מה הקמת. אני כבר יומיים יושבת על זה ורק מגלה עוד ועוד. זה אשכרה מכניס הכל. אני בשוק, תקשיבי. זה מטורף.",
    en: "<b>I've been on it for two days and I keep discovering more and more.</b> I'm in shock.",
  },
  {
    id: "enjoy", width: 1290, height: 532,
    he: "היוש, רק רציתי להחמיא לך על coflow. אני ממש נהנית מזה, את אלופה.",
    en: "Just wanted to compliment you on Coflow. <b>I'm really enjoying it.</b>",
    by: "Lior, tour guide",
  },
  {
    id: "dreams", width: 862, height: 234,
    he: "יואו אני ביום מחשב מטורלל שעושה לי פרפרים ונדפק. לי. המוח. בכנות אין לי מושג אם המערכת הזו פתוחה כרגע לכל מי שרוצה אבל אני כל כך שונאת מערכות CRM ואישה אחת משוגעת פשוט יוצאת בימים אלו את כל החלומות שלי במערכת אחת. אני מעריצה.",
    en: "I hate CRM systems so much, and one crazy woman is <b>building everything I ever dreamed of in one system.</b>",
    by: "Lior Ben Naftali, social media manager",
  },
  {
    id: "genius", width: 1290, height: 265,
    he: "מדובר באישה שהיא גאון ונכס לאנושות. אני כבר שם ומחכה למפגש ברביעי!",
    en: "This woman is <b>a genius and a gift to humanity.</b> I'm already in.",
    by: "Asia, business consultant",
  },
  {
    id: "level", width: 1531, height: 478,
    he: "חופרת קצת במערכת ואני נהנית ברמות. זה מדהים ובא לי בול בזמן.",
    en: "Digging around in the system and <b>enjoying it so much.</b> It's amazing, and it came at exactly the right time.",
    by: "Lior Ben Naftali, social media manager",
  },
  {
    id: "wow", width: 1103, height: 214,
    he: "תרימי לעצמך דחוף יא משוגעת, זה חולני. זה מטורלל, זה וואו!",
    en: "Give yourself a pat on the back, right now. <b>This is insane. This is wow!</b>",
    by: "Lior Ben Naftali, social media manager",
  },
  {
    id: "live", width: 1286, height: 213,
    he: "את המלכה. מחכה לראות את זה בלייב, אין כמו להשאיר כסף בכיס. וואו אין, זה הגן התימני.",
    en: "Can't wait to see it live. <b>Nothing beats keeping money in your pocket.</b>",
  },
  {
    id: "buy", width: 1289, height: 215,
    he: "ברור שנרכוש! את מטורפת.",
    en: "<b>Of course we're buying!</b> You're incredible.",
  },
];

// Three columns of about the same height, before and after "more" is pressed.
// VOICES itself is in order of strength: the order of the row on a phone.
export const VOICE_COLUMNS = [
  { show: ["dream", "ten"], more: ["genius", "level"] },
  { show: ["dreamcome", "focus", "every"], more: ["dreams", "wow"] },
  { show: ["snob", "days"], more: ["enjoy", "live", "buy"] },
];

const COPY = {
  he: { h: "מה בעלות עסקים כמוך <b>אומרות על קופלו.</b>", note: "", more: "עוד עדויות" },
  en: { h: "What business owners like you <b>say about Coflow.</b>", note: "Real messages from customers, translated from Hebrew.", more: "Read more" },
} as const;

export const getVoicesCopy = (locale: Locale) => COPY[locale];
