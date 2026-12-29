import type { Locale } from "./locale-path";
import type { GuidePage } from "./guide-content";
import { getCompareGuide } from "./guide-compare-content";

// Guides written for what people type into a search box: "a system for
// building digital courses", "a platform for selling courses", "an AI-based
// business management system", "a landing page for a course". They use the
// same page, the same FAQ markup and the same sitemap as the other guides
// (lib/guide-content.ts → components/discovery-page.tsx); nothing new is built
// for them. Facts come from lib/discovery-content.ts and the public plans:
// Starter free, Freelancer €36, Online Business €59, Pro €99 a month, cancel
// any time, 0% Coflow fee on sales. No other platform is named here.

export const NEED_GUIDE_SLUGS = [
  "digital-course-building-system",
  "digital-course-platform",
  "ai-business-management-system",
  "course-landing-page",
] as const;

export function getNeedGuide(slug: string, locale: Locale): GuidePage | null {
  const he = locale === "he";
  const price = { label: he ? "המסלולים והמחירים" : "Plans and prices", path: "/#price" };
  const courses = { label: he ? "קורסים דיגיטליים בקופלו" : "Digital courses in Coflow", path: "/solutions/digital-courses" };
  const funnels = { label: he ? "משפכים בקופלו" : "Sales funnels in Coflow", path: "/solutions/sales-funnels" };
  const crm = { label: he ? "ניהול לקוחות בקופלו" : "CRM in Coflow", path: "/solutions/crm" };
  const ai = { label: he ? "ניהול מותג עם AI" : "AI brand management", path: "/solutions/ai-brand-management" };
  const acProducts = { label: he ? "באקדמיה: מוצרים וקורסים" : "Academy: products and courses", path: "/academy/products" };
  const acFunnels = { label: he ? "באקדמיה: משפכים, דפים וטפסים" : "Academy: funnels, pages and forms", path: "/academy/funnels" };
  const acBrand = { label: he ? "באקדמיה: פרופיל מותג" : "Academy: brand profile", path: "/academy/brand" };
  const plansFaq = {
    q: he ? "כמה עולה קופלו?" : "How much does Coflow cost?",
    a: he
      ? "יש ארבעה מסלולים: Starter בחינם, Freelancer ב-36 יורו לחודש, Online Business ב-59 יורו ו-Pro ב-99 יורו. בתשלום לשנה מקבלים חודשיים מתנה. אפשר לבטל בכל זמן, וקופלו לא גובה עמלה על המכירות שלך (0%)."
      : "There are four plans: Starter is free, Freelancer is €36 a month, Online Business €59 and Pro €99. Paying yearly gives you 2 months free. You can cancel any time, and Coflow takes no fee on your sales (0%).",
  };

  if (slug === "digital-course-building-system") return {
    title: he ? "מערכת לבניית קורסים דיגיטליים: מה היא צריכה לכלול" : "A system for building digital courses: what it needs to include",
    description: he
      ? "מה צריכה לכלול מערכת לבניית קורסים דיגיטליים: פרקים ושיעורים, דף רכישה, תשלום, גישה ותלמידות. ואיך קופלו בונה את כל זה במקום אחד."
      : "What a system for building digital courses needs: chapters and lessons, a buy page, payment, access and students. And how Coflow builds all of it in one place.",
    intro: he
      ? "מערכת לבניית קורסים דיגיטליים צריכה לעשות חמישה דברים: לארגן את התוכן, למכור אותו, לגבות תשלום, לפתוח גישה ולשמור קשר עם התלמידות. בדקי אותם לפי הסדר לפני שאת בוחרת, כי קורס מוכן שחסר לו אחד מהם נתקע בדיוק שם."
      : "A system for building digital courses has to do five things: organise the content, sell it, take payment, open access and stay in touch with students. Check them in that order before you choose, because a finished course that lacks one of them gets stuck right there.",
    sections: [
      {
        title: he ? "מה בונים בתוך הקורס" : "What you build inside the course",
        paragraphs: [
          he
            ? "הבסיס הוא פרקים ושיעורים. כל שיעור יכול להיות וידאו, טקסט, קובץ להורדה או בוחן. בקופלו הווידאו נשאר באתר שבו את מעלה אותו היום (יוטיוב, וימאו, וויסטיה או באני), והשיעור מציג אותו."
            : "The base is chapters and lessons. A lesson can be a video, text, a downloadable file or a quiz. In Coflow the video stays where you host it today (YouTube, Vimeo, Wistia or Bunny) and the lesson displays it.",
          he
            ? "מעבר לשיעורים צריך שלושה דברים: עמוד קורס שהתלמידה נכנסת אליו, תעודת סיום, ורשימת תלמידות שבה רואים איפה כל אחת עצרה. במסלול Pro אפשר גם לשחרר פרקים לפי לוח זמנים."
            : "Beyond lessons you need three things: a course page students enter, a completion certificate, and a student list that shows where each one stopped. On the Pro plan you can also release chapters on a schedule.",
        ],
        links: [courses, acProducts],
      },
      {
        title: he ? "מה צריך מסביב לקורס" : "What the course needs around it",
        paragraphs: [
          he
            ? "קורס בלי דף רכישה אי אפשר למכור, ודף רכישה בלי גישה אוטומטית יוצר עבודה ידנית אחרי כל תשלום. לכן המערכת צריכה לחבר שלושה שלבים: דף שמסביר מה מקבלים, תשלום בסליקה שלך, ופתיחת גישה מיד אחרי התשלום."
            : "A course without a buy page can't be sold, and a buy page without automatic access creates manual work after every payment. The system has to connect three steps: a page that explains what the buyer gets, payment through your own processor, and access that opens right after payment.",
          he
            ? "בקופלו הקורס הוא מוצר בעסק. אפשר למכור אותו בכמה חבילות, למשל הקורס לבדו והקורס עם ליווי, ולמכור כמה קורסים יחד. מי שקנתה נכנסת לרשימת התפוצה שבחרת, ומקבלת את המיילים שהגדרת לתלמידות."
            : "In Coflow the course is an offer in your business. You can sell it in several packages, such as the course alone and the course with coaching, and sell several courses together. Whoever buys joins the mailing list you chose and receives the student emails you set up.",
        ],
        links: [funnels, acFunnels],
      },
      {
        title: he ? "איך בונים קורס בקופלו, שלב אחר שלב" : "How to build a course in Coflow, step by step",
        paragraphs: [
          he
            ? "קופלו בונה טיוטה, ואת עוברת עליה. אפשר לכתוב את הפרקים בעצמך או לבקש מקלוד או מ-ChatGPT לבנות מבנה ראשון מתוך פרופיל המותג וההצעה שלך."
            : "Coflow builds a draft and you go over it. You can write the chapters yourself, or ask Claude or ChatGPT to build a first structure from your brand profile and offer.",
        ],
        steps: he
          ? [
              "הגדירי את הקורס כמוצר: למי הוא מיועד, מה הוא מלמד ומה המחיר.",
              "סדרי פרקים ושיעורים, והוסיפי לכל שיעור את הווידאו או הטקסט.",
              "בני את דף הרכישה וחברי את הסליקה שלך.",
              "הגדירי לאיזו רשימה נכנסות הרוכשות ואילו מיילים הן מקבלות.",
              "פתחי את הקורס כתלמידה, ורק אז פרסמי.",
            ]
          : [
              "Define the course as an offer: who it is for, what it teaches and its price.",
              "Arrange chapters and lessons, and add the video or text to each lesson.",
              "Build the buy page and connect your own card processor.",
              "Choose the list buyers join and the emails they receive.",
              "Open the course as a student, and only then publish.",
            ],
      },
      {
        title: he ? "בדיקה לפני שמוכרים" : "Test before you sell",
        paragraphs: [
          he
            ? "קני את הקורס בעצמך. בדקי שהגישה נפתחת מיד, שהמייל מגיע, שהשיעור נפתח בטלפון ושהעברית מופיעה נכון בדף התשלום. את הקורס אפשר לראות כמו שתלמידה רואה אותו, לפני שמישהי אחרת רואה אותו."
            : "Buy the course yourself. Check that access opens at once, that the email arrives, that a lesson opens on a phone and that the checkout shows your language correctly. You can view the course as a student sees it before anyone else does.",
          he
            ? "הידע, ההבטחה והתוצאה של הקורס נשארים באחריותך. ה-AI עוזר בטיוטות ובארגון; האישור הסופי שלך."
            : "The expertise, the promise and the outcome of the course remain your responsibility. AI helps with drafts and organisation; the final approval is yours.",
        ],
        links: [price],
      },
    ],
    faqs: [
      {
        q: he ? "באילו מסלולים אפשר לבנות קורסים?" : "Which plans let me build courses?",
        a: he
          ? "במסלולי Online Business ו-Pro. בהם אפשר לבנות קורסים ותלמידות ללא הגבלה, למכור אותם בסליקה שלך ולפתוח גישה מיד אחרי התשלום."
          : "Online Business and Pro. They allow unlimited courses and students, selling through your own processor and opening access right after payment.",
      },
      {
        q: he ? "יש לי קורס במערכת אחרת. אפשר להעביר אותו?" : "My course lives in another system. Can I move it?",
        a: he
          ? "כן. קלוד יכול להעביר את הקורס לקופלו, ואת רשימת התלמידות מייבאים מקובץ. אחרי ההעברה בני שיעור אחד, קני אותו כתלמידה ובדקי שהגישה נפתחת."
          : "Yes. Claude can bring the course into Coflow, and you import the student list from a file. After the move, build one lesson, buy it as a student and check that access opens.",
      },
      {
        q: he ? "איפה מאחסנים את הסרטונים?" : "Where do I host the videos?",
        a: he
          ? "ביוטיוב, וימאו, וויסטיה או באני. השיעור בקופלו מציג את הסרטון משם."
          : "On YouTube, Vimeo, Wistia or Bunny. The lesson in Coflow displays the video from there.",
      },
      plansFaq,
    ],
    academy: "products",
  };

  if (slug === "digital-course-platform") return {
    title: he ? "פלטפורמה לקורסים דיגיטליים: איך מוכרים קורס ומקבלים תשלום" : "A platform for digital courses: how to sell a course and get paid",
    description: he
      ? "פלטפורמה למכירת קורסים דיגיטליים צריכה דף רכישה, סליקה וגישה אוטומטית. מה לבדוק, ואיך מוכרים קורס בקופלו עם 0% עמלה על מכירות."
      : "A platform for selling digital courses needs a buy page, payment and automatic access. What to check, and how to sell a course in Coflow with 0% fee on sales.",
    intro: he
      ? "פלטפורמה לקורסים דיגיטליים נבחנת ברגע אחד: מישהי לוחצת על כפתור הרכישה. מה שקורה מאותה לחיצה ועד שהיא פותחת את השיעור הראשון הוא מה שצריך לבדוק."
      : "A platform for digital courses is judged at one moment: someone clicks the buy button. What happens between that click and the first lesson opening is what you need to check.",
    sections: [
      {
        title: he ? "המסלול שהפלטפורמה צריכה לסגור" : "The path the platform has to close",
        paragraphs: [
          he
            ? "מכירה של קורס היא רצף קצר, וכל חוליה בו יכולה להישבר. בדקי שכל החוליות מחוברות, בלי שאת מעתיקה נתונים ביניהן ביד."
            : "Selling a course is a short chain, and every link can break. Check that all the links are connected, with no copying of data between them by hand.",
        ],
        steps: he
          ? [
              "דף רכישה שמסביר מה מקבלים ומה המחיר.",
              "תשלום בסליקה שלך.",
              "גישה לקורס שנפתחת מיד אחרי התשלום.",
              "מיילים שהתלמידה מקבלת אחרי הרכישה.",
              "הרוכשת נשמרת ברשימה ובכרטיס לקוחה, כדי שאפשר יהיה להמשיך איתה.",
            ]
          : [
              "A buy page that explains what the buyer gets and the price.",
              "Payment through your own processor.",
              "Course access that opens right after payment.",
              "The emails the student receives after buying.",
              "The buyer is saved to a list and a client card, so you can keep in touch.",
            ],
      },
      {
        title: he ? "שאלות לשאול לפני שבוחרים" : "Questions to ask before you choose",
        paragraphs: [
          he
            ? "רשימת יכולות לא עונה על מה שחשוב. שאלי את אלה, וקבלי תשובה לכל אחת לפני ששילמת:"
            : "A feature list doesn't answer what matters. Ask these, and get an answer to each before you pay:",
        ],
        steps: he
          ? [
              "הסליקה שלי או של הפלטפורמה? ומי מקבל את הכסף?",
              "יש עמלה על כל מכירה, מעבר למחיר המנוי?",
              "הדף, הטופס והמייל עובדים בעברית ובכיווניות נכונה?",
              "אפשר לייצא את רשימת התלמידות אם אעבור?",
              "מה קורה למי שהתחילה לשלם ולא סיימה?",
            ]
          : [
              "Is the processor mine or the platform's, and who receives the money?",
              "Is there a fee on every sale on top of the subscription?",
              "Do the page, form and email work in my language and direction?",
              "Can I export my student list if I move?",
              "What happens to someone who started paying and didn't finish?",
            ],
        links: [price],
      },
      {
        title: he ? "איך מוכרים קורס בקופלו" : "How you sell a course in Coflow",
        paragraphs: [
          he
            ? "בקופלו הקורס נמכר דרך הסליקה שלך. החשבון הוא שלך והכסף נכנס אלייך, וקופלו לא גובה עמלה על המכירות (0%). אחרי התשלום הגישה לקורס נפתחת לבד."
            : "In Coflow the course is sold through your own card processor. The account is yours and the money comes to you, and Coflow takes no fee on sales (0%). After payment, course access opens by itself.",
          he
            ? "במסלולי Online Business ו-Pro אפשר להגדיר מייל המשך למי שהתחילה לשלם ולא סיימה, וסדרת קליטה למי שקנתה. בעמוד של כל מוצר רואים מאיזה ערוץ הגיעו הקונות שלו, למשל הקישור בביו או דף נחיתה מסוים."
            : "On Online Business and Pro you can set up a follow-up email for someone who started paying and didn't finish, and a welcome series for whoever bought. Each product's page shows which channel its buyers came from, such as the link in bio or a specific landing page.",
        ],
        links: [courses, funnels, acProducts],
      },
      {
        title: he ? "מה קופלו לא עושה בשבילך" : "What Coflow doesn't do for you",
        paragraphs: [
          he
            ? "קופלו לא מפרסמת מודעות ולא מנהלת קבוצות וואטסאפ. המסלול שמתואר כאן מתחיל מהרגע שמישהי משאירה פרטים או נכנסת לדף הרכישה שלך."
            : "Coflow doesn't run ads or manage WhatsApp groups. The path described here starts when someone leaves their details or reaches your buy page.",
        ],
      },
    ],
    faqs: [
      {
        q: he ? "האם קופלו גובה עמלה על מכירת קורס?" : "Does Coflow take a fee on a course sale?",
        a: he
          ? "לא. קופלו לא גובה עמלה על המכירות שלך (0%). התשלום עובר דרך הסליקה שלך, והתנאים מולה נקבעים בינך לבינה."
          : "No. Coflow takes no fee on your sales (0%). Payment goes through your own processor, and its terms are between you and it.",
      },
      {
        q: he ? "באילו חברות סליקה אפשר למכור?" : "Which card processors can I sell with?",
        a: he
          ? "קארדקום או Stripe. לפני שמתחילות, ודאי שהסליקה שלך נתמכת."
          : "Cardcom or Stripe. Before you start, check that your processor is supported.",
      },
      {
        q: he ? "מתי התלמידה מקבלת גישה?" : "When does the student get access?",
        a: he
          ? "מיד אחרי התשלום. בדקי זאת פעם אחת בעצמך: קני את הקורס כתלמידה ופתחי את השיעור הראשון."
          : "Right after payment. Check it once yourself: buy the course as a student and open the first lesson.",
      },
      plansFaq,
    ],
    academy: "products",
  };

  if (slug === "ai-business-management-system") return {
    title: he ? "מערכת ניהול עסק מבוססת AI: מה היא עושה ואיך בוחרים" : "An AI-based business management system: what it does and how to choose",
    description: he
      ? "מערכת ניהול עסק מבוססת AI מחברת מוצרים, דפים, מיילים ולקוחות. מה היא עושה בפועל, מה נשאר אצלך, ואיך קופלו עובדת עם קלוד ו-ChatGPT."
      : "An AI-based business management system connects offers, pages, email and clients. What it does in practice, what stays with you, and how Coflow works with Claude and ChatGPT.",
    intro: he
      ? "מערכת ניהול עסק מבוססת AI שווה משהו כשהיא עושה עבודה בתוך העסק שלך, ולא רק כותבת טקסט. מה שצריך לבדוק: האם הטיוטה נבנית במקום שבו נמצאים המוצרים והלקוחות שלך, והאם את מאשרת לפני שמשהו יוצא."
      : "An AI-based business management system is worth something when it does work inside your business, not just writes text. What to check: is the draft built where your offers and clients live, and do you approve before anything goes out.",
    sections: [
      {
        title: he ? "מה מערכת כזו עושה בפועל" : "What such a system does in practice",
        paragraphs: [
          he
            ? "היא מחזיקה במקום אחד את מה שהעסק מוכר ואת האנשים שקונים: מוצרים, קורסים, דפי נחיתה, טפסים, רשימות תפוצה, סדרות מיילים, אוטומציות ואנשי קשר. ה-AI עובד על כל אלה יחד, ולכן הוא יכול לבנות דף שמחובר למוצר ולרשימה, ולא רק לנסח כותרת."
            : "It keeps in one place what the business sells and the people who buy: offers, courses, landing pages, forms, mailing lists, email sequences, automations and contacts. The AI works across all of them, so it can build a page that is connected to an offer and a list, not just word a headline.",
        ],
        links: [ai, crm],
      },
      {
        title: he ? "מערכת מותאמת אישית או כלי מדף" : "A custom system or an off-the-shelf tool",
        paragraphs: [
          he
            ? "בניית מערכת משלך מחייבת לחבר סליקה, דיוור, דפים ורשימת לקוחות, ולתחזק את החיבורים. כלי מדף חוסך את העבודה הזו, אבל יכתוב לכולן אותו דבר אם הוא לא מכיר את העסק שלך."
            : "Building your own system means connecting payments, email, pages and a client list, and maintaining the connections. An off-the-shelf tool saves that work, but it writes the same thing for everyone if it doesn't know your business.",
          he
            ? "בקופלו ההתאמה האישית באה מפרופיל המותג: הקהל, ההצעה והקול שלך נשמרים כמסגרת, וכל טיוטה נכתבת מתוכה. המערכת עצמה מוכנה, ואת מתאימה אותה אלייך בפרופיל ובמוצרים שהגדרת."
            : "In Coflow the personalisation comes from the brand profile: your audience, offer and voice are kept as the frame, and every draft is written from it. The system itself is ready, and you fit it to yourself through the profile and the offers you define.",
        ],
        links: [acBrand],
      },
      {
        title: he ? "איך עובדים עם קלוד או ChatGPT בקופלו" : "Working with Claude or ChatGPT in Coflow",
        paragraphs: [
          he
            ? "מחברים את קופלו לקלוד או ל-ChatGPT, כותבים מה צריך, והטיוטה נבנית בחשבון שלך. אפשר לבקש דף הרשמה לוובינר, סדרת מיילים להשקה, טופס או טיוטת קורס."
            : "You connect Coflow to Claude or ChatGPT, write what you need, and the draft is built in your account. You can ask for a webinar sign-up page, a launch email sequence, a form or a course draft.",
        ],
        steps: he
          ? [
              "מלאי את פרופיל המותג: קהל, הצעה וקול.",
              "הגדירי את המוצרים שאת מוכרת.",
              "חברי את קופלו לקלוד או ל-ChatGPT וכתבי מה את צריכה.",
              "עברי על הטיוטה שנבנתה, תקני, ואשרי.",
            ]
          : [
              "Fill in the brand profile: audience, offer and voice.",
              "Define the offers you sell.",
              "Connect Coflow to Claude or ChatGPT and write what you need.",
              "Go over the draft that was built, correct it, and approve.",
            ],
      },
      {
        title: he ? "מה נשאר אצלך" : "What stays with you",
        paragraphs: [
          he
            ? "שום דבר לא נשלח ולא מתפרסם לפני שאישרת. בדקי עובדות, מחירים והבטחות בכל טיוטה. ה-AI לא מכיר כל שינוי בעסק שלך, ואינו מחליף שיקול דעת מקצועי."
            : "Nothing is sent or published until you approve it. Check facts, prices and promises in every draft. The AI doesn't know every change in your business and doesn't replace professional judgement.",
        ],
        links: [price],
      },
    ],
    faqs: [
      {
        q: he ? "מה ההבדל בין מערכת כזו לשיחה רגילה עם ChatGPT או קלוד?" : "How is this different from a regular chat with ChatGPT or Claude?",
        a: he
          ? "בשיחה רגילה את מקבלת טקסט ומעתיקה אותו בעצמך. כשקופלו מחוברת, הדף, הטופס או סדרת המיילים נבנים כטיוטה בחשבון שלך, לצד המוצרים ואנשי הקשר. הטיוטה עדיין דורשת בדיקה ואישור שלך."
          : "In a regular chat you get text and copy it over yourself. With Coflow connected, the page, form or email sequence is built as a draft in your account, next to your offers and contacts. You still review and approve it.",
      },
      {
        q: he ? "צריך לדעת לתכנת כדי להשתמש בזה?" : "Do I need to code to use this?",
        a: he
          ? "לא. כותבים לקלוד או ל-ChatGPT מה צריך, והעבודה הטכנית נעשית בתוך קופלו. את בודקת את התוצאה ומאשרת."
          : "No. You write to Claude or ChatGPT what you need and the technical work is done inside Coflow. You check the result and approve.",
      },
      {
        q: he ? "האם ה-AI שולח מיילים או מפרסם בלי לשאול?" : "Does the AI send emails or publish without asking?",
        a: he
          ? "לא. טיוטה שנוצרה אינה אישור לפרסום או לשליחה. את מאשרת לפני שמשהו יוצא ללקוחות."
          : "No. A generated draft is not approval to publish or send. You approve before anything reaches customers.",
      },
      plansFaq,
    ],
    academy: "brand",
  };

  if (slug === "course-landing-page") return {
    title: he ? "דף נחיתה לקורס או לסדנה: מה כותבים בו, שלב אחר שלב" : "A landing page for a course or workshop: what to write, step by step",
    description: he
      ? "מה נכנס לדף נחיתה לקורס או לסדנה: כותרת, למי זה מתאים, מה לומדים, מחיר, שאלות והנעה לפעולה אחת. עם בדיקה לפני פרסום ודרך לבנות אותו בקופלו."
      : "What goes into a landing page for a course or workshop: headline, who it is for, what they learn, price, questions and one call to action. With a pre-launch check and how to build it in Coflow.",
    intro: he
      ? "דף נחיתה לקורס או לסדנה עושה דבר אחד: מביא את מי שהגיעה אליו לפעולה אחת, הרשמה או רכישה. כל חלק בדף צריך לענות על שאלה שהיא שואלת לפני שהיא מחליטה."
      : "A landing page for a course or workshop does one thing: it brings whoever arrives to one action, signing up or buying. Every part of the page has to answer a question she asks before she decides.",
    sections: [
      {
        title: he ? "מה כותבים בדף, לפי הסדר" : "What to write on the page, in order",
        paragraphs: [
          he
            ? "כתבי את החלקים בסדר הזה. כל חלק קצר, ובכל אחד יש עניין אחד."
            : "Write the parts in this order. Keep each short, with one point in each.",
        ],
        steps: he
          ? [
              "כותרת: מה היא תדע או תוכל לעשות בסוף הקורס, במשפט אחד.",
              "למי זה מתאים ולמי לא. שני משפטים מספיקים.",
              "מה לומדים: רשימת הפרקים או המפגשים, כל אחד בשורה.",
              "מי מלמדת: מה הניסיון שלך בנושא. כתבי רק מה שנכון.",
              "המלצות ותוצאות: רק של תלמידות אמיתיות שנתנו אישור. אם אין עדיין, השמיטי את החלק.",
              "מחיר, תנאי רכישה ומה כלול.",
              "שאלות נפוצות: התאריכים, הגישה, החזרים ומה קורה אם מפספסים מפגש.",
              "הנעה לפעולה אחת, וחוזרים עליה בסוף הדף.",
            ]
          : [
              "Headline: what she will know or be able to do at the end, in one sentence.",
              "Who it suits and who it doesn't. Two sentences are enough.",
              "What they learn: the chapters or sessions, one per line.",
              "Who teaches: your experience in the subject. Write only what is true.",
              "Testimonials and results: only from real students who gave permission. If there are none yet, leave the part out.",
              "Price, terms of purchase and what is included.",
              "Common questions: dates, access, refunds and what happens if someone misses a session.",
              "One call to action, repeated at the end of the page.",
            ],
      },
      {
        title: he ? "קורס או סדנה: מה שונה" : "Course or workshop: what differs",
        paragraphs: [
          he
            ? "בדף של סדנה כתבי את התאריך, השעה והמשך בראש הדף, ואת מספר המקומות רק אם הוא באמת מוגבל. בדף של קורס כתבי מתי הגישה נפתחת ואם הפרקים נפתחים כולם יחד או לפי לוח זמנים."
            : "On a workshop page put the date, time and length at the top, and the number of places only if it is truly limited. On a course page say when access opens and whether all chapters open together or on a schedule.",
          he
            ? "הנעה לפעולה אחת פירושה בחירה אחת. קורס במחיר נגיש יכול להוביל לרכישה ישירה. תוכנית שדורשת בדיקת התאמה מובילה לטופס, ומשם לשיחה."
            : "One call to action means one choice. A course at an accessible price can lead to a direct purchase. A programme that needs a fit check leads to a form, and from there to a call.",
        ],
      },
      {
        title: he ? "איך בונים את הדף בקופלו" : "How to build the page in Coflow",
        paragraphs: [
          he
            ? "דף נחיתה בקופלו נבנה מבלוקים, ואפשר לבקש מקלוד טיוטה ראשונה מתוך פרופיל המותג וההצעה. הטופס מחובר למוצר ולרשימת תפוצה: מי שממלאת אותו נשמרת כאיש קשר, וסדרת מיילים יכולה להמשיך אחריה."
            : "A landing page in Coflow is built from blocks, and you can ask Claude for a first draft from your brand profile and offer. The form is connected to the offer and a mailing list: whoever fills it in is saved as a contact, and an email sequence can follow her.",
        ],
        steps: he
          ? [
              "הגדירי את הקורס או הסדנה כמוצר.",
              "בני את הדף לפי הסדר שלמעלה, או בקשי מקלוד טיוטה.",
              "חברי את הטופס או את כפתור הרכישה למוצר ולרשימה.",
              "כתבי את המייל הראשון שהנרשמת מקבלת.",
            ]
          : [
              "Define the course or workshop as an offer.",
              "Build the page in the order above, or ask Claude for a draft.",
              "Connect the form or the buy button to the offer and the list.",
              "Write the first email a new sign-up receives.",
            ],
        links: [funnels, acFunnels],
      },
      {
        title: he ? "בדיקה לפני פרסום" : "Check before publishing",
        paragraphs: [
          he
            ? "פתחי את הדף בטלפון ומלאי את הטופס בעצמך. בדקי שהמייל מגיע, שהקישורים נפתחים ושאחרי התשלום מתקבלת הגישה הנכונה. רק כשהמסלול עובד אפשר לדעת אם הבעיה בהצעה או בדף."
            : "Open the page on a phone and fill in the form yourself. Check that the email arrives, the links open and the right access follows payment. Only when the path works can you tell whether the problem is the offer or the page.",
        ],
        links: [courses, price],
      },
    ],
    faqs: [
      {
        q: he ? "מה ההבדל בין דף נחיתה לדף רכישה?" : "What is the difference between a landing page and a buy page?",
        a: he
          ? "דף נחיתה מביא לפעולה אחת, כמו הרשמה או רכישה. דף רכישה הוא הדף שבו משלמים. בקורס במחיר נגיש אפשר לאחד אותם, ובתוכנית שדורשת שיחה הדף מוביל קודם לטופס."
          : "A landing page leads to one action, such as signing up or buying. A buy page is where payment happens. For a course at an accessible price you can combine them, and for a programme that needs a call the page leads to a form first.",
      },
      {
        q: he ? "כמה ארוך צריך להיות דף נחיתה לקורס?" : "How long should a landing page for a course be?",
        a: he
          ? "מספיק ארוך כדי לענות על השאלות שלפני ההחלטה, ולא יותר. קורס במחיר גבוה צריך בדרך כלל יותר הסבר מקורס במחיר נגיש. אם חלק בדף לא עונה על שאלה, מוחקים אותו."
          : "Long enough to answer the questions before the decision, and no longer. A higher-priced course usually needs more explanation than an accessible one. If a part of the page answers no question, delete it.",
      },
      {
        q: he ? "אפשר שקלוד יבנה לי את הדף?" : "Can Claude build the page for me?",
        a: he
          ? "כן. קלוד בונה טיוטה של דף נחיתה בחשבון שלך מתוך פרופיל המותג וההצעה. את עוברת על הטקסט, בודקת עובדות ומחירים, ומאשרת לפני פרסום."
          : "Yes. Claude builds a landing page draft in your account from your brand profile and offer. You go over the text, check facts and prices, and approve before publishing.",
      },
      plansFaq,
    ],
    academy: "funnels",
  };

  return getCompareGuide(slug, locale);
}
