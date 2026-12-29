import type { Locale } from "@/lib/locale-path";

// The words of /about, from Batel's email "קופי עמוד אודות" of 2026-12-29. Hers
// word for word (her edits of the same evening included); never reword without her. The cancelled systems and their
// monthly sum are from her own list of the same day, with what she did in each. In Hebrew the product is
// "קופלו", masculine, as everywhere else. Strings may hold <b> and <br>, drawn by
// components/home3/rich.tsx.

// Her receipts (Drive, 2026-12-29), address, card and account numbers already blurred
// by her. One is missing: Typeform.
export const RECEIPTS: Record<string, readonly [string, number, number]> = {
  ActiveCampaign: ["/receipts/activecampaign.webp", 1012, 1060],
  Wix: ["/receipts/wix.webp", 1150, 840],
  Calendly: ["/receipts/calendly.webp", 1290, 293],
  Podbean: ["/receipts/podbean.webp", 1290, 907],
  Asana: ["/receipts/asana.webp", 1290, 950],
  Hopp: ["/receipts/hopp.webp", 1150, 840],
  Zapier: ["/receipts/zapier.webp", 1290, 255],
  // No receipt: Typeform's own price page (2026-12-29), and the window says so.
  Typeform: ["/receipts/typeform.webp", 1360, 760],
};

// Her own profiles, real screenshots (2026-12-29), shown under the first paragraph, then the
// club: its logo and its member count, from her studio the same day.
export const PROOF = ["/proof/instagram.webp", "/proof/tiktok.webp", "/proof/youtube.webp"] as const;

const ABOUT = {
  he: {
    title: "אודות קופלו",
    description: "בניתי את המערכת שהייתי צריכה, ואז לימדתי אותה לבנות בשבילך. הקורסים, הדפים, המיילים, הלקוחות והתשלומים בסטודיו אחד.",
    eye: "אודות",
    h1: "בניתי את המערכת שהייתי צריכה. <b>ואז לימדתי אותה לבנות בשבילך.</b>",
    story: [
      "<b>אני בתאל.</b> בניתי קהילה של \u200e70+\u200e אלף עוקבים ברשתות החברתיות, מועדון, קורסים דיגיטליים עם כ־5,000 תלמידות, שיחות ייעוץ, וסוכנות שאני מנהלת היום, עם מאות לקוחות לאורך השנים.",
      "ובכל יום, העסק שלי עצמו היה מפוזר. קורסים במערכת אחת, מייל באחרת, לקוחות בגיליון, תשלומים במקום אחר. אף פעם לא ידעתי בדיוק מה כל המספרים של העסק שלי. המערכות לא התחברו אחת לשנייה, אז שילמתי על עוד מערכת, זאפייר, רק כדי שתחבר בין כולן. קלנדלי לשיחות הייעוץ. מעקב ריטיינרים וחתימה דיגיטלית לסוכנות. זה פשוט הצטבר והצטבר והצטבר.",
      "הרגע שבו זה התהפך לא היה דרמטי. פשוט הרמתי את הראש וקלטתי: <b>אני כבר שמונה שנים בעסק, ועדיין בונה תשתית.</b> כל מהלך חדש, עוד מערכת. ועם צוות, כל מערכת חדשה היא עוד הכשרה, עוד הרגל חדש, עד שזה נהיה חלק מהשגרה. זה היה מתסכל.",
      "לא הבנתי למה אף אחד לא בנה מקום אחד שיש בו הכול. האמת שאני כן מבינה: המערכות האלה לא נבנו על ידי אנשים שבאמת מריצים את מה שפרסונל ברנד צריך. רציתי לשים לזה סוף, <b>אז בניתי את קופלו.</b>",
      "היום אני מנהלת את כל העסק בקופלו. הקורסים, המועדון, הפודקאסט, תוכנית התוכן, המשימות, ה־CRM, הדיוור. כל הצוות מחובר למערכת אחת. ופתאום הכול מרגיש קל. הצוות שלי התחיל להוציא ניוזלטר לסוכנות ביוזמתו. לכל מפגש מועדון יש מיילים לפני, אוטומטיים, ויותר אנשים מגיעים. פעם תמיד נשארו קצוות פתוחים: הוצאת מוצר, אבל לא כתבת את סדרת המיילים כי כבר היית בדבר הבא. היום קל לסגור את הקצוות האלה.",
      "ואז הגיע ה־AI, וכולם אמרו שהסוכן יחליף הכול. הוא לא החליף. קלוד כתב דפי מכירה מהממים, והלקוחות שלי עדיין שאלו את אותה שאלה: שלחי לי לינק כדי שאקנה. מישהו צריך לשלוח את המייל, לגבות את התשלום, לתת לתלמידה להיכנס, ולזכור מי שילמה.",
    ],
    // What the screenshots under the first paragraph show (PROOF, same order).
    proof: ["האינסטגרם של בתאל: 57.9 אלף עוקבים", "הטיקטוק של בתאל: 15 אלף עוקבים", "היוטיוב של בתאל: 1,390 עוקבים"],
    club: { name: "מועדון הבוסיות", count: "503 מנויות" },
    place: {
      h: "קופלו הוא <b>המקום הזה.</b>",
      text: "קלוד ו־ChatGPT מתחברים אליו ובונים בתוכו, איפה שהלקוחות שלך כבר נמצאים.",
    },
    cards: [
      {
        h: "מי בונה את זה איתי?",
        text: "צוות של אנשי שיווק. מומחים בשיווק אורגני, במשפכים, בקמפיינים. האנליטיקות, הפיקסלים, מפות החום, כלי התוכן האורגני, דפי הנחיתה, הכול נבנה על ידי אנשים שעושים את זה לפרנסתם ויודעים מה צריך.",
      },
      {
        h: "למי זה <b>לא</b> מתאים?",
        text: "למי שהעסק הוא תחביב. למי שמנהל הכול בוואטסאפ, מעלה תוכן כשיש כוח, ושולח מייל כשהוא נזכר בסוף השנה. אם אין לך כוונה לעשות את הדברים שיטתיים, קופלו לא בשבילך.",
      },
    ],
    money: {
      receipt: "הקבלה של",
      pricePage: "עמוד המחירים של",
      close: "סגירה",
      h: "אלה המערכות <b>שביטלתי.</b>",
      systems: [
        { name: "ActiveCampaign", use: "דיוור ומכירות", price: 196 },
        { name: "Wix", use: "קורסים דיגיטליים", price: 36 },
        { name: "Calendly", use: "קביעת שיחות ייעוץ", price: 17 },
        { name: "Podbean", use: "הפודקאסט", price: 34 },
        { name: "Asana", use: "משימות של הצוות", price: 83 },
        { name: "Hopp", use: "עמוד קישורים לביו", price: 8 },
        { name: "Zapier", use: "חיבור בין כולן", price: 26 },
        { name: "Typeform", use: "טפסים ושאלונים", price: 25 },
      ],
      text: "עלו לי <b>425 אירו</b> כל חודש. היום הכול במקום אחד.",
    },
    closing: "אם גם את רוצה לגדול, ולהפסיק להרגיש שאת כל הזמן בונה תשתית, בואי תראי איך זה נראה כשהכול במקום אחד. <b>ההרשמה בחינם.</b>",
    sign: { name: "בתאל צוברי", role: "מייסדת קופלו" },
    company: "קופלו מופעל על ידי",
    // The strip on the home page that leads here: sentences from the story above.
    home: {
      h: "נבנה על ידי בעלת עסק,<br><b>לבעלות עסקים.</b>",
      text: "לא הבנתי למה אף אחד לא בנה מקום אחד שיש בו הכול. רציתי לשים לזה סוף, אז בניתי את קופלו.",
      link: "לסיפור שלי",
    },
  },
  en: {
    title: "About Coflow",
    description: "I built the system I needed. Then I taught it to build for you. Your courses, pages, email, clients and payments in one studio.",
    eye: "About",
    h1: "I built the system I needed. <b>Then I taught it to build for you.</b>",
    story: [
      "<b>I'm Batel.</b> I built a community of 70,000+ followers on social media, a membership club, digital courses with around 5,000 students, consulting calls, and an agency I run today, with hundreds of clients over the years.",
      "And every day, my own business was scattered. Courses in one system, email in another, clients in a spreadsheet, payments somewhere else. I never knew exactly what my business numbers were. The systems didn't talk to each other, so I paid for another system, Zapier, just to connect them all. Calendly for consulting calls. Retainer tracking and digital signing for the agency. It just kept piling up.",
      "The turning point wasn't dramatic. I just looked up and realized: <b>eight years in business, and I'm still building infrastructure.</b> Every new move, another system. And with a team, every new system means more training, another new habit, until it becomes routine. It was exhausting.",
      "I couldn't understand why nobody had built one place with everything in it. Actually, I do understand: those systems weren't built by people who actually run what a personal brand needs. I wanted to put an end to it, <b>so I built Coflow.</b>",
      "Today I run my whole business in Coflow. Courses, club, podcast, content plan, tasks, CRM, email. My whole team is connected to one system. And suddenly everything feels easy. My team started sending a newsletter for the agency on their own initiative. Every club meeting now has automatic emails before it, and more people show up. There used to always be loose ends: you launched a product, but never wrote the email sequence because you were already on to the next thing. Now those loose ends are easy to close.",
      "Then AI arrived, and everyone said the agent would replace everything. It didn't. Claude wrote beautiful sales pages, and my customers still asked the same question: send me a link so I can buy. Someone has to send the email, take the payment, let the student in, and remember who paid.",
    ],
    // What the screenshots under the first paragraph show (PROOF, same order).
    proof: ["Batel's Instagram: 57.9K followers", "Batel's TikTok: 15K followers", "Batel's YouTube: 1.39K subscribers"],
    club: { name: "Bosses Club", count: "503 members" },
    place: {
      h: "Coflow is <b>that place.</b>",
      text: "Claude and ChatGPT connect to it and build inside it, where your customers already are.",
    },
    cards: [
      {
        h: "Who builds this with me?",
        text: "A team of marketers. Experts in organic marketing, funnels, campaigns. The analytics, the pixels, the heatmaps, the organic content tools, the landing pages, all built by people who do this for a living and know what's needed.",
      },
      {
        h: "Who is it <b>not</b> for?",
        text: "Anyone treating their business as a hobby. Anyone running everything on WhatsApp, posting when they feel like it, sending an email when they remember at the end of the year. If you don't plan to make things systematic, Coflow isn't for you.",
      },
    ],
    money: {
      receipt: "Receipt:",
      pricePage: "Price page:",
      close: "Close",
      h: "These are the systems <b>I cancelled.</b>",
      systems: [
        { name: "ActiveCampaign", use: "Email and sales", price: 196 },
        { name: "Wix", use: "Online courses", price: 36 },
        { name: "Calendly", use: "Booking consulting calls", price: 17 },
        { name: "Podbean", use: "The podcast", price: 34 },
        { name: "Asana", use: "Team tasks", price: 83 },
        { name: "Hopp", use: "Link in bio page", price: 8 },
        { name: "Zapier", use: "Connecting them all", price: 26 },
        { name: "Typeform", use: "Forms and questionnaires", price: 25 },
      ],
      text: "They cost me <b>€425</b> every month. Today it's all in one place.",
    },
    closing: "If you want to grow, and stop feeling like you're always building infrastructure, come see what it looks like when everything is in one place. <b>Start free.</b>",
    sign: { name: "Batel Tzuberi", role: "Founder of Coflow" },
    company: "Coflow is operated by",
    home: {
      h: "Built by a business owner,<br><b>for business owners.</b>",
      text: "I couldn't understand why nobody had built one place with everything in it. I wanted to put an end to it, so I built Coflow.",
      link: "Read my story",
    },
  },
} as const;

export type AboutCopy = (typeof ABOUT)[Locale];
export const getAboutCopy = (locale: Locale): AboutCopy => ABOUT[locale];
