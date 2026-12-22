import type { Locale } from "@/lib/locale-path";

// The words of /about, as Batel wrote them on 2026-12-22 (her email "קופי לעמוד
// אודות"). Hers word for word; never reword without her. In Hebrew the product is
// "קופלו", masculine, as everywhere else. Strings may hold <b> and <br>, drawn by
// components/home3/rich.tsx.
const ABOUT = {
  he: {
    title: "אודות קופלו",
    description: "בניתי את המערכת שהייתי צריכה, ואז לימדתי אותה לבנות בשבילך. הקורסים, הדפים, המיילים, הלקוחות והתשלומים בסטודיו אחד.",
    eye: "אודות",
    h1: "בניתי את המערכת שהייתי צריכה. <b>ואז לימדתי אותה לבנות בשבילך.</b>",
    story: [
      "<b>אני בתאל.</b> בניתי קהל של 58,000 איש וסוכנות שניהלה מותגים של אחרים. ובכל יום, העסק שלי עצמו היה מפוזר: קורסים במערכת אחת, מייל באחרת, לקוחות בגיליון, תשלומים במקום אחר.",
      "ואז הגיע ה־AI, וכולם אמרו שהסוכן יחליף הכול. הוא לא החליף. קלוד כתב דפי מכירה מהממים, והלקוחות שלי עדיין שאלו את אותה שאלה: שלחי לי לינק כדי שאקנה. מישהו צריך לשלוח את המייל, לגבות את התשלום, לתת לתלמידה להיכנס, ולזכור מי שילמה.",
    ],
    place: {
      h: "קופלו הוא <b>המקום הזה.</b>",
      text: "הקורסים, הדפים, המיילים, הלקוחות והתשלומים שלך חיים בסטודיו אחד, וקופלו יודע מה לבנות הלאה. הוא מזהה מה עוצר את המכירות, בונה את מה שחסר.",
    },
    cards: [
      {
        h: "קופלו הוא ליוצרי קורסים, מאמנים ויועצים שמנהלים עסק של אדם אחד:",
        text: "אנשים שמוכרים ידע ושירותים, ומעדיפים לאשר עבודה טובה במקום להרכיב אותה מעשרה כלים.",
      },
      {
        h: "תביאי את הסוכן שלך.",
        text: "קלוד ו־ChatGPT מתחברים לקופלו ובונים בתוכו, איפה שהלקוחות שלך כבר נמצאים.",
      },
    ],
    company: "קופלו מופעל על ידי",
  },
  en: {
    title: "About Coflow",
    description: "I built the system I needed. Then I taught it to build for you. Your courses, pages, email, clients and payments in one studio.",
    eye: "About",
    h1: "I built the system I needed. <b>Then I taught it to build for you.</b>",
    story: [
      "<b>I'm Batel.</b> I built an audience of 58,000 people and an agency that ran other people's brands. And every day, my own business was scattered: courses in one system, email in another, clients in a spreadsheet, payments somewhere else.",
      "Then AI arrived, and everyone said the agent would replace everything. It didn't. Claude wrote beautiful sales pages, and my customers still asked the same question: send me a link so I can buy. Someone has to send the email, take the payment, let the student in, and remember who paid.",
    ],
    place: {
      h: "Coflow is <b>that place.</b>",
      text: "Your courses, pages, email, clients and payments live in one studio, and Coflow knows what to build next. It spots what is holding sales back, builds what is missing.",
    },
    cards: [
      {
        h: "Coflow is for course creators, coaches and consultants running a one-person business:",
        text: "people who sell knowledge and services, and who would rather approve good work than assemble it from ten tools.",
      },
      {
        h: "Bring your agent.",
        text: "Claude and ChatGPT connect to Coflow and build inside it, where your customers already are.",
      },
    ],
    company: "Coflow is operated by",
  },
} as const;

export const getAboutCopy = (locale: Locale) => ABOUT[locale];
