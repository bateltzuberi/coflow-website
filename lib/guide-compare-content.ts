import type { Locale } from "./locale-path";
import type { GuidePage } from "./guide-content";

// Batel's three comparison articles. The English is hers (typos fixed only);
// the Hebrew is written natively. Competitor names are allowed here because
// these are her own comparison articles. Competitor prices were checked on
// 2026-12-22 against Kajabi's pricing page and Stan Store's help centre.

export function getCompareGuide(slug: string, locale: Locale): GuidePage | null {
  const he = locale === "he";
  const price = { label: he ? "המסלולים והמחירים" : "Plans and prices", path: "/#price" };
  const privacy = { label: he ? "מדיניות הפרטיות" : "Privacy policy", path: "/privacy" };
  const courses = { label: he ? "קורסים דיגיטליים בקופלו" : "Digital courses in Coflow", path: "/solutions/digital-courses" };
  const crm = { label: he ? "ניהול לקוחות בקופלו" : "CRM in Coflow", path: "/solutions/crm" };

  if (slug === "coflow-vs-claude") return {
    title: he ? "קופלו או רק קלוד: מה סוכן AI יכול ומה לא יכול לעשות בשביל העסק" : "Coflow vs. \"Just Use Claude\": What an AI Agent Can and Cannot Do for Your Business",
    description: he
      ? "קלוד כותב דף מכירה, מתכנן קורס ומנסח מיילים. מי שולח אותם, גובה תשלום, מכניסה תלמידות וזוכרת לקוחות? בדיקה בארבע שאלות."
      : "Claude can write your sales page, outline your course and draft your emails. Who sends the email, takes the payment, lets the student in and remembers customers? A four-question test.",
    intro: he
      ? "קלוד יכול לכתוב את דף המכירה, לתכנן את הקורס, לנסח את המיילים ולתכנן את ההשקה בתוך דקות. אז למה צריך את קופלו? כי בנייה היא חצי מהעבודה. החצי השני הוא מה שקורה אחרי שהדף קיים."
      : "Claude can write your sales page. It can outline your course, draft your emails, and plan your launch in minutes. So why would you need Coflow at all? Because building is only half the job. The other half is what happens after the page exists.",
    sections: [
      {
        title: he ? "בדיקת הצעד האחרון" : "The last-step test",
        paragraphs: [
          he ? "שאלי ארבע שאלות על כל דבר שה-AI בונה בשבילך:" : "Ask these four questions about anything your AI builds for you:",
          he ? "מי שולח את המייל? קלוד כותב ניוזלטר מצוין. כדי לשלוח אותו ל-2,000 אנשים ברשימה, לעקוב אחרי פתיחות, לטפל בהסרות ולהפעיל סדרת קבלת פנים אוטומטית צריך מערכת דיוור." : "1. Who sends the email? Claude writes a perfect newsletter. Sending it to your list of 2,000 people, tracking opens, handling unsubscribes, and running an automated welcome sequence takes an email system.",
          he ? "מי גובה את התשלום? דף מכירה יפה עדיין צריך עמוד תשלום, כפתור תשלום, חשבוניות והחזרים." : "2. Who takes the payment? A beautiful sales page still needs a checkout, a payment button, invoices, and refunds.",
          he ? "מי מכניסה את התלמידה? מתווה של קורס הוא לא קורס. תלמידות צריכות כניסה עם סיסמה, איפוס סיסמה, מעקב התקדמות, וגישה שנפתחת אחרי תשלום ונסגרת אחרי החזר." : "3. Who lets the student in? A course outline is not a course. Students need a login, a password reset, progress tracking, and access that opens after payment and closes after a refund.",
          he ? "מי זוכרת? מי קנתה אתמול בלילה, מי עוד לא התחילה את הקורס, מי שילמה פעמיים? סוכן עונה כשאת שואלת. מערכת לעסק זוכרת גם כשלא שאלת." : "4. Who remembers? Who bought last night, who has not started the course, who paid twice? An agent answers when you ask. A business system remembers when you don't.",
        ],
      },
      {
        title: he ? "לא בוחרים בין השניים" : "You don't choose between them",
        paragraphs: [
          he ? "קופלו לא מחליפה את קלוד, וקלוד לא מחליף את קופלו." : "Coflow is not a replacement for Claude, and Claude is not a replacement for Coflow.",
          he ? "קלוד מכין: את טקסט הדף, את מבנה הקורס ואת טיוטות המיילים." : "Claude prepares: the page text, the course structure, the email drafts.",
          he ? "קופלו היא המקום שבו זה קורה: הלקוחה משלמת, נכנסת וקולטת את המיילים שלך." : "Coflow is where it happens: the customer pays, logs in, and receives your emails.",
          he ? "מחברים את קלוד או את ChatGPT לקופלו וכותבים במילים פשוטות מה רוצים. הסוכן בונה את זה בתוך קופלו, איפה שהלקוחות, התלמידות, התשלומים ורשימת התפוצה כבר נמצאים." : "Connect Claude or ChatGPT to Coflow and describe what you want in plain words. The agent builds it inside Coflow, where your customers, students, payments and mailing list already live.",
        ],
        links: [crm, courses],
      },
      {
        title: he ? "למי זה מתאים" : "Who this is for",
        paragraphs: [
          he ? "יוצרות, מאמנות, יועצות, בעלות קורסים ועסקים של אישה אחת: קורסים, דפי מכירה, מיילים, ניהול לקוחות ותשלומים בסטודיו אחד. מתחילים בחינם במסלול Starter, והמסלולים בתשלום מ-36 יורו לחודש, עם 0% עמלה על המכירות שלך." : "Creators, coaches, consultants, course owners and other one-person businesses: courses, sales pages, email, CRM and payments in one studio, with a free Starter plan, paid plans from €36/month and 0% taken from your sales.",
        ],
        links: [price, privacy],
      },
      {
        title: he ? "שורה תחתונה" : "Bottom line",
        paragraphs: [
          he ? "סוכן בלי מקום לעבוד בו הוא עובדת חרוצה בלי חנות, בלי קופה ובלי רשימת לקוחות. קופלו היא החנות. תביאי את הסוכן שלך." : "An agent without a place to work is a hardworking employee with no shop, no register and no customer list. Coflow is the shop. Bring your agent.",
        ],
      },
    ],
    faqs: [
      {
        q: he ? "אם קלוד כותב לי הכול, בשביל מה אני צריכה את קופלו?" : "If Claude writes everything for me, why do I need Coflow?",
        a: he ? "קלוד מכין טקסטים ומבנים. שליחת מיילים לרשימה, גביית תשלום, כניסה של תלמידות לקורס וזיכרון של מי קנתה ומי לא דורשים מערכת. קופלו היא המערכת הזאת." : "Claude prepares text and structure. Sending email to a list, taking payment, letting students into a course and remembering who bought takes a system. Coflow is that system.",
      },
      {
        q: he ? "האם צריך לבחור בין קופלו לקלוד?" : "Do I have to choose between Coflow and Claude?",
        a: he ? "לא. מחברים את קלוד או את ChatGPT לקופלו, והסוכן בונה בתוך קופלו, איפה שהלקוחות, התשלומים והרשימה כבר נמצאים." : "No. You connect Claude or ChatGPT to Coflow, and the agent builds inside Coflow, where your customers, payments and list already live.",
      },
      {
        q: he ? "מה ארבע השאלות של בדיקת הצעד האחרון?" : "What are the four questions of the last-step test?",
        a: he ? "מי שולח את המייל, מי גובה את התשלום, מי מכניסה את התלמידה, ומי זוכרת. אם אין לך תשובה לאחת מהן, חסר לך מקום שבו העבודה קורית." : "Who sends the email, who takes the payment, who lets the student in, and who remembers. If one has no answer, you are missing a place where the work happens.",
      },
      {
        q: he ? "כמה עולה קופלו?" : "How much does Coflow cost?",
        a: he ? "מתחילים בחינם במסלול Starter, והמסלולים בתשלום מ-36 יורו לחודש, עם 0% עמלה על המכירות שלך." : "Starter is free. Paid plans start at €36 a month, with 0% taken from your sales.",
      },
    ],
    academy: "brand",
  };

  if (slug === "coflow-vs-kajabi") return {
    title: he ? "קופלו או Kajabi: השוואה כנה ליוצרות קורסים שעובדות לבד" : "Coflow vs. Kajabi: An Honest Comparison for Solo Course Creators",
    description: he
      ? "קופלו מול Kajabi ליוצרת קורסים שעובדת לבד: מה שתיהן עושות, איפה קופלו שונה, מחירים שפורסמו ב-22.12.2026 ובאילו מקרים Kajabi מתאימה יותר."
      : "Coflow vs. Kajabi for solo coaches and course creators: what both do, where Coflow is different, published prices checked December 22, 2026, and where Kajabi may fit better.",
    intro: he
      ? "Kajabi היא פלטפורמה מוכרת לקורסים ולחברויות, הכול במקום אחד. קופלו חדשה יותר: סטודיו לעסקים של אישה אחת, יוצרות, מאמנות, יועצות ובעלות קורסים, עם AI במרכז. כך הן מתקרבות ומתרחקות."
      : "Kajabi is a well-known all-in-one platform for courses and memberships. Coflow is a newer studio built for one-person businesses — creators, coaches, consultants and course owners — with AI at the center. Here is how they compare.",
    sections: [
      {
        title: he ? "מה שתיהן עושות" : "What both do",
        paragraphs: [
          he ? "אירוח קורסים דיגיטליים עם כניסה לתלמידות ומעקב התקדמות" : "Host digital courses with student logins and progress",
          he ? "דפי מכירה ותשלום" : "Sales pages and checkout",
          he ? "ניוזלטרים וסדרות מיילים אוטומטיות" : "Email newsletters and automated sequences",
          he ? "ניהול לקוחות ותלמידות" : "Customer and student management",
        ],
      },
      {
        title: he ? "איפה קופלו שונה" : "Where Coflow is different",
        paragraphs: [
          he ? "ה-AI בונה איתך. כותבים במילים פשוטות קורס, דף או סדרת מיילים, או מחברים את קלוד או את ChatGPT והסוכן בונה בתוך קופלו. מעבר ממערכות אחרות, קורסים, תלמידות, רשימות תפוצה ודפים, נעשה בעזרת AI." : "AI builds with you. Describe a course, page or email sequence in plain words, or connect Claude/ChatGPT and let the agent build inside Coflow. Migration from other systems — courses, students, mailing lists, pages — is handled with AI assistance.",
          he ? "בנויה לאישה אחת. הממשק, המחירים והתמיכה מניחים בעלת עסק שעובדת לבד, ולא צוות עם מחלקת שיווק." : "Built for one person. The interface, pricing and support assume a solo founder, not a team with a marketing department.",
          he ? "מחיר. בקופלו מתחילים בחינם במסלול Starter, והמסלולים בתשלום הם Freelancer ב-36 יורו לחודש, Online Business ב-59 ו-Pro ב-99, עם 0% עמלה על המכירות שלך. המסלולים ש-Kajabi פרסמה (נבדקו ב-22.12.2026): Basic ב-179 דולר לחודש, Growth ב-249 ו-Pro ב-499 בחיוב חודשי, או 143, 199 ו-399 דולר לחודש בחיוב שנתי." : "Price. Coflow has a free Starter plan. The paid plans are Freelancer at €36/month, Online Business at €59 and Pro at €99, with 0% taken from your sales. Kajabi's published plans (checked December 22, 2026) are Basic $179/month, Growth $249/month and Pro $499/month billed monthly, or $143, $199 and $399/month billed annually.",
          he ? "שפות. ממשק ותמיכה באנגלית ובעברית." : "Languages. Interface and support in English and Hebrew.",
        ],
        links: [price, privacy],
      },
      {
        title: he ? "איפה Kajabi עשויה להתאים יותר" : "Where Kajabi may fit better",
        paragraphs: [
          he ? "צוותים גדולים שצריכים הרשאות ותפקידים מתקדמים" : "Large teams that need advanced permissions and roles",
          he ? "עסקים שתלויים באינטגרציות ספציפיות של Kajabi או בתוכנית השותפים שלה" : "Businesses that depend on Kajabi-specific integrations or its affiliate system",
          he ? "מי שרוצה את הוותק הארוך ביותר ואת ספריית התבניות הגדולה ביותר" : "Anyone who wants the longest track record and the biggest template library",
        ],
      },
      {
        title: he ? "שורה תחתונה" : "Bottom line",
        paragraphs: [
          he ? "אם את מאמנת או יוצרת קורסים שעובדת לבד ורוצה ש-AI יעשה את הבנייה, עם מקום רגוע אחד לקורסים, מיילים, לקוחות ותשלומים, קופלו נבנתה בשבילך. אם את מנהלת פעילות גדולה עם צוות, בדקי היטב את היכולות של מסלול Pro." : "If you are a solo coach or course creator who wants AI to do the building and one calm place for courses, email, customers and payments, Coflow was made for you. If you run a larger operation with a team, compare the Pro plan features carefully.",
        ],
      },
    ],
    faqs: [
      {
        q: he ? "מה Kajabi וקופלו עושות שתיהן?" : "What do Kajabi and Coflow both do?",
        a: he ? "שתיהן מארחות קורסים עם כניסה ומעקב התקדמות, מציעות דפי מכירה ותשלום, ניוזלטרים וסדרות מיילים אוטומטיות וניהול של לקוחות ותלמידות." : "Both host courses with student logins and progress, offer sales pages and checkout, email newsletters and automated sequences, and manage customers and students.",
      },
      {
        q: he ? "כמה עולה Kajabi לעומת קופלו?" : "How does Kajabi's price compare with Coflow's?",
        a: he ? "בקופלו מתחילים בחינם במסלול Starter, והמסלולים בתשלום הם Freelancer ב-36 יורו לחודש, Online Business ב-59 ו-Pro ב-99, עם 0% עמלה על מכירות. Kajabi פרסמה (נבדק ב-22.12.2026) Basic ב-179 דולר, Growth ב-249 ו-Pro ב-499 לחודש בחיוב חודשי, או 143, 199 ו-399 דולר בחיוב שנתי." : "Coflow has a free Starter plan. The paid plans are Freelancer at €36/month, Online Business at €59 and Pro at €99, with 0% taken from your sales. Kajabi's published plans (checked December 22, 2026) are Basic $179, Growth $249 and Pro $499 a month billed monthly, or $143, $199 and $399 a month billed annually.",
      },
      {
        q: he ? "מתי Kajabi מתאימה יותר?" : "When may Kajabi fit better?",
        a: he ? "לצוותים גדולים שצריכים הרשאות ותפקידים מתקדמים, לעסקים שתלויים באינטגרציות ספציפיות של Kajabi או בתוכנית השותפים שלה, ולמי שרוצה את הוותק הארוך ביותר ואת ספריית התבניות הגדולה ביותר." : "Large teams that need advanced permissions and roles, businesses that depend on Kajabi-specific integrations or its affiliate system, and anyone who wants the longest track record and the biggest template library.",
      },
      {
        q: he ? "אפשר להעביר לקופלו קורסים, תלמידות ורשימות תפוצה?" : "Can I move my courses, students and lists into Coflow?",
        a: he ? "כן. מעבר ממערכות אחרות, קורסים, תלמידות, רשימות תפוצה ודפים, נעשה בעזרת AI." : "Yes. Migration from other systems — courses, students, mailing lists, pages — is handled with AI assistance.",
      },
    ],
    academy: "products",
  };

  if (slug === "coflow-vs-stan-store") return {
    title: he ? "קופלו או Stan Store: חנות בלינק בביו או סטודיו לכל העסק?" : "Coflow vs. Stan Store: Link-in-Bio Shop or Whole Business Studio?",
    description: he
      ? "Stan Store היא חנות בלינק בביו. קופלו היא סטודיו לכל העסק שמאחורי הלינק: קורסים, מיילים, ניהול לקוחות ו-AI. השוואה עם מחירים שפורסמו ב-22.12.2026."
      : "Stan Store is a link-in-bio shop. Coflow is a full studio for the business behind the link: courses, email, CRM and AI. A comparison with published prices checked December 22, 2026.",
    intro: he
      ? "Stan Store היא חנות פופולרית בלינק בביו למכירת מוצרים דיגיטליים מהרשתות החברתיות. קופלו היא סטודיו מלא לניהול העסק שמאחורי הלינק. הן פותרות בעיות שונות."
      : "Stan Store is a popular link-in-bio shop for selling digital products from social media. Coflow is a full studio for running the business behind the link. They solve different problems.",
    sections: [
      {
        title: he ? "מה Stan Store עושה טוב" : "What Stan Store does well",
        paragraphs: [
          he ? "חנות פשוטה שיושבת בביו של אינסטגרם או טיקטוק" : "A simple storefront that lives in your Instagram or TikTok bio",
          he ? "הקמה מהירה למכירת קבצים להורדה, קביעת פגישות ומוצרים דיגיטליים קטנים" : "Quick setup for selling downloads, bookings and small digital products",
          he ? "בנויה ליוצרות שמוכרות קודם כול מהרשתות" : "Built for creators who sell from social first",
        ],
      },
      {
        title: he ? "איפה קופלו הולכת רחוק יותר" : "Where Coflow goes further",
        paragraphs: [
          he ? "קורסים מלאים עם מודולים, כניסה לתלמידות, מעקב התקדמות וחברויות, ולא רק קבצים להורדה." : "Full courses with modules, student logins, progress and memberships — not only downloads.",
          he ? "מיילים מובנים: ניוזלטרים, סדרות אוטומטיות ורשימה שבבעלותך, במקום לשכור חשיפה מפלטפורמה." : "Email built in: newsletters, automated sequences, and a list you own, instead of renting reach from a platform.",
          he ? "ניהול לקוחות: פניות, לקוחות, עסקאות, שאלונים וקביעת פגישות באותו מקום עם המכירות שלך." : "CRM: leads, customers, deals, questionnaires and booking in the same place as your sales.",
          he ? "בנייה עם AI: כותבים במילים פשוטות דף, קורס או משפך, או מחברים את קלוד או את ChatGPT והסוכן בונה בתוך קופלו." : "AI building: describe a page, course or funnel in plain words, or connect Claude/ChatGPT to build inside Coflow.",
          he ? "מחיר: בקופלו מתחילים בחינם במסלול Starter, והמסלולים בתשלום מ-36 יורו לחודש, עם 0% עמלה על המכירות שלך. המסלולים ש-Stan Store פרסמה (נבדקו ב-22.12.2026): Creator ב-29 דולר לחודש, Creator Pro ב-99 ו-Creator Max ב-299 בחיוב חודשי. המסלול הראשון של Stan זול יותר, אבל שליחת מיילים לרשימה וזרימות אוטומטיות נמצאות ב-Creator Pro. לכן משווים את המסלול שבאמת תצטרכי, לא רק את מחיר ההתחלה." : "Price: Coflow has a free Starter plan and paid plans from €36/month, with 0% taken from your sales. Stan Store's published plans (checked December 22, 2026) are Creator $29/month, Creator Pro $99/month and Creator Max $299/month billed monthly. Stan's entry plan is cheaper; email broadcasts and automated flows sit on Creator Pro, so compare the plan you would actually need, not only the starting price.",
        ],
        links: [price, privacy],
      },
      {
        title: he ? "שורה תחתונה" : "Bottom line",
        paragraphs: [
          he ? "אם את צריכה רק לינק בביו שמוכר קובץ להורדה, Stan Store מספיקה. אם את בונה עסק, עם קורסים, רשימת תפוצה ולקוחות שאת זוכרת בשמם, את צריכה סטודיו ולא רק חנות. זו קופלו." : "If you only need a bio link that sells a download, Stan Store is enough. If you are building a business — courses, a mailing list, customers you remember by name — you need a studio, not only a storefront. That is Coflow.",
        ],
      },
    ],
    faqs: [
      {
        q: he ? "מה ההבדל בין Stan Store לקופלו?" : "What is the difference between Stan Store and Coflow?",
        a: he ? "Stan Store היא חנות בלינק בביו שמוכרת מוצרים דיגיטליים מהרשתות. קופלו היא סטודיו מלא לעסק שמאחורי הלינק: קורסים, מיילים, ניהול לקוחות ובנייה עם AI." : "Stan Store is a link-in-bio shop that sells digital products from social media. Coflow is a full studio for the business behind the link: courses, email, CRM and AI building.",
      },
      {
        q: he ? "כמה עולה Stan Store לעומת קופלו?" : "How much does Stan Store cost compared with Coflow?",
        a: he ? "Stan Store פרסמה (נבדק ב-22.12.2026) Creator ב-29 דולר לחודש, Creator Pro ב-99 ו-Creator Max ב-299 בחיוב חודשי. בקופלו מתחילים בחינם במסלול Starter, והמסלולים בתשלום מ-36 יורו לחודש, עם 0% עמלה על מכירות." : "Stan Store's published plans (checked December 22, 2026) are Creator $29/month, Creator Pro $99/month and Creator Max $299/month billed monthly. Coflow has a free Starter plan and paid plans from €36/month, with 0% taken from your sales.",
      },
      {
        q: he ? "באיזה מסלול של Stan Store יש מיילים?" : "Which Stan Store plan has email?",
        a: he ? "שליחת מיילים לרשימה וזרימות אוטומטיות נמצאות ב-Creator Pro. המסלול הראשון, Creator, זול יותר, ולכן כדאי להשוות את המסלול שבאמת תצטרכי." : "Email broadcasts and automated flows sit on Creator Pro. The entry plan is cheaper, so compare the plan you would actually need.",
      },
      {
        q: he ? "מתי Stan Store מספיקה?" : "When is Stan Store enough?",
        a: he ? "כשצריך רק לינק בביו שמוכר קובץ להורדה. כשבונים עסק עם קורסים, רשימת תפוצה ולקוחות, צריך סטודיו ולא רק חנות." : "When you only need a bio link that sells a download. When you are building a business with courses, a mailing list and customers, you need a studio, not only a storefront.",
      },
    ],
    academy: "funnels",
  };

  return null;
}
