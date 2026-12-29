export type CompareLanding = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { title: string; paragraphs: string[]; items?: { name: string; text: string }[] }[];
  faqs: { q: string; a: string }[];
  related: { label: string; path: string }[];
};

const PRICE_NOTE = "Prices below were checked on the providers' official pricing pages and help centres. They are as of January 2027, in the currency each company publishes, and can change. Payment processors also charge their own card fees.";

const COFLOW = "Coflow has a free Starter plan. Paid plans are Freelancer at €36 a month, Online Business at €59 a month, and Pro at €99 a month. Coflow takes 0% of your sales. The product covers courses, bookings, payments, email, CRM, landing pages, and AI through Claude or ChatGPT.";

export const COMPARE_PAGES: CompareLanding[] = [
  {
    slug: "kajabi",
    path: "/compare/kajabi",
    title: "Coflow vs Kajabi",
    description: "A fair comparison of Coflow and Kajabi for coaches and course creators: what each product covers, published prices as of January 2027, and when each one fits.",
    h1: "Coflow vs Kajabi",
    intro: "Kajabi is a long-running all-in-one platform for courses, memberships, email and checkout. Coflow is a newer studio for coaches, course creators and service businesses, with a free plan and AI that can build inside the account. This page compares published facts, not slogans.",
    sections: [
      {
        title: "What both products cover",
        paragraphs: [
          "Both can host a course, take payment, send email, and keep a record of customers. Kajabi also sells websites, communities, coaching and a customer app. Coflow sells courses, bookings, payments, email, CRM, landing pages and a website from one workspace.",
        ],
      },
      {
        title: "Published prices as of January 2027",
        paragraphs: [
          PRICE_NOTE,
          "Kajabi's pricing page lists Basic at $179 a month, Growth at $249 a month, and Pro at $499 a month on monthly billing. Annual billing is listed as $143, $199 and $399 a month, billed yearly. Kajabi says it takes 0% revenue share. Card processing still applies. On Kajabi Payments in the United States, published card rates are 2.9% + 30¢ on Basic, 2.8% + 30¢ on Growth, and 2.7% + 30¢ on Pro. If you use an outside processor in a region where Kajabi Payments is offered, Kajabi lists an extra fee of 2% on Basic, 1% on Growth and 0.5% on Pro.",
          COFLOW,
        ],
      },
      {
        title: "Where each one may fit",
        paragraphs: [
          "Kajabi may fit a business that wants its longest track record, a large template library, affiliate tools on Growth and Pro, and a branded app on Pro. Coflow may fit a solo coach or course creator who wants to start free, keep fees on sales at 0%, and use Claude or ChatGPT to draft pages, emails and courses inside the account.",
          "If you already run a large team on Kajabi, compare Pro features and migration work before you move. If you are choosing a first system, compare the free Coflow Starter plan with Kajabi's 14-day trial.",
        ],
      },
    ],
    faqs: [
      { q: "Is Coflow cheaper than Kajabi?", a: "On published prices as of January 2027, Coflow starts free and paid plans are €36, €59 and €99 a month. Kajabi's monthly plans start at $179. The right comparison is the plan that covers the work you actually do, including contacts, courses and email." },
      { q: "Does Kajabi take a cut of sales?", a: "Kajabi's pricing page says it takes 0% revenue share. Card processing fees still apply, and an extra fee can apply if you use an outside processor where Kajabi Payments is offered." },
      { q: "Does Coflow take a cut of sales?", a: "No. Coflow takes 0% of your sales. Your payment processor still charges its own fee." },
      { q: "Can I use AI with both?", a: "Kajabi lists Kajabi Cofounder and a connection to Claude and other AI tools. Coflow works with Claude and ChatGPT so you can describe what to build in plain words." },
    ],
    related: [
      { label: "Kajabi alternatives", path: "/alternatives/kajabi" },
      { label: "Stan Store alternatives", path: "/alternatives/stan-store" },
      { label: "Coflow home", path: "/" },
    ],
  },
  {
    slug: "kajabi",
    path: "/alternatives/kajabi",
    title: "Kajabi alternatives",
    description: "A fair list of Kajabi alternatives for coaches and course creators, with Coflow first and published prices as of January 2027.",
    h1: "Kajabi alternatives",
    intro: "People look for Kajabi alternatives when the monthly price, contact limits, or the way a platform handles a small coaching business no longer fit. This list starts with Coflow, then names other established options. Each note uses published facts.",
    sections: [
      {
        title: "How to read this list",
        paragraphs: [
          PRICE_NOTE,
          "No platform is the right answer for every business. Check the current pricing page before you move courses, students or a mailing list.",
        ],
      },
      {
        title: "Alternatives",
        paragraphs: ["Coflow is listed first because this is Coflow's site. The other names are real options with their own strengths."],
        items: [
          { name: "Coflow", text: COFLOW + " Start at coflow.social/en." },
          { name: "Teachable", text: "Teachable's pricing page lists Starter at $39 a month with a 7.5% transaction fee, Builder at $89 a month with 0% transaction fees, and Growth at $189 a month. Annual billing is lower. Teachable is built around courses, coaching and digital products, with payments and tax handling." },
          { name: "Thinkific", text: "Thinkific's pricing page lists Start at $109 a month, Grow at $219 a month, and Expand at $499 a month on monthly billing. Thinkific Payments uses processor-style card fees. A separate third-party gateway fee can apply if you use Stripe or PayPal instead." },
          { name: "Podia", text: "Podia's pricing page, shown with annual billing, lists Mover at $42 a month billed yearly with a 5% Podia fee, Shaker at $84 a month billed yearly with no Podia fee, and Earthquaker at $150 a month billed yearly. Courses, downloads, coaching, community and email are part of the product. Stripe or PayPal fees still apply." },
          { name: "systeme.io", text: "systeme.io publishes a free plan and paid plans at $17, $47 and $97 a month. It covers funnels, email, courses and bookings, with 0% transaction fees on its own pricing page. Processor fees still apply." },
        ],
      },
    ],
    faqs: [
      { q: "What is a good Kajabi alternative for a solo coach?", a: "That depends on whether you need courses only, or courses plus email, bookings and client records. Coflow, Teachable, Thinkific, Podia and systeme.io all publish plans that can cover a solo education business. Compare the plan limits, not only the headline price." },
      { q: "Which Kajabi alternative has a free plan?", a: "As of January 2027, Coflow publishes a free Starter plan and systeme.io publishes a free plan with usage limits. Teachable, Thinkific, Podia and Kajabi publish trials rather than a lasting free plan." },
      { q: "Do these platforms take a percentage of sales?", a: "Coflow takes 0%. Kajabi says it takes 0% revenue share. Teachable Starter lists a 7.5% fee. Podia Mover lists a 5% fee. Processor card fees are separate on every platform." },
    ],
    related: [
      { label: "Coflow vs Kajabi", path: "/compare/kajabi" },
      { label: "Stan Store alternatives", path: "/alternatives/stan-store" },
      { label: "Coflow home", path: "/" },
    ],
  },
  {
    slug: "stan-store",
    path: "/alternatives/stan-store",
    title: "Stan Store alternatives",
    description: "Stan Store alternatives for coaches and course creators who need more than a link-in-bio shop. Coflow is listed first, with published prices as of January 2027.",
    h1: "Stan Store alternatives",
    intro: "Stan Store is a link-in-bio store for courses, digital products and bookings. Some coaches later need email, a CRM, landing pages and a fuller course setup. This page lists alternatives, with Coflow first, and keeps the comparison factual.",
    sections: [
      {
        title: "What Stan Store publishes",
        paragraphs: [
          PRICE_NOTE,
          "Stan's help centre lists Creator at $29 a month or $300 a year, Creator Pro at $99 a month or $948 a year, and Creator Max at $299 a month or $3,000 a year. Stan says it takes 0% of transactions. Stripe or PayPal processing fees still apply. Creator includes a storefront, bookings, courses, lead magnets and community features. Email marketing tools are listed on Creator Pro.",
        ],
      },
      {
        title: "Alternatives",
        paragraphs: ["Coflow is listed first because this is Coflow's site."],
        items: [
          { name: "Coflow", text: COFLOW + " It is a business studio rather than a link-in-bio shop." },
          { name: "Beacons", text: "Beacons' help centre lists a free plan with a 9% seller fee, Creator at $10 a month with a 9% seller fee, Creator Plus at $30 a month with 0% seller fees, and Creator Max at $100 a month. Courses and memberships are listed on Creator Plus. Stripe and PayPal fees still apply." },
          { name: "Gumroad", text: "Gumroad's pricing page lists no monthly fee. Direct sales are 10% + 50¢ per transaction. Sales through Gumroad Discover are 30%. Gumroad acts as merchant of record for tax." },
          { name: "Linktree", text: "Linktree is mainly a link-in-bio page, with paid plans for design, analytics and selling tools. Its pricing page lists a free plan and paid Starter, Pro and Premium plans. Check the live page for the price in your currency. It is a lighter option if you only need a page of links." },
          { name: "Kajabi", text: "Kajabi is a fuller course and membership platform. As of January 2027 its monthly plans are $179, $249 and $499. It may fit if you want a larger all-in-one suite and can carry that monthly cost." },
        ],
      },
    ],
    faqs: [
      { q: "Is Stan Store enough to run a coaching business?", a: "Stan can sell products, host courses and take bookings from a link in bio. If you also need a CRM, longer email sequences, landing pages and a website in one place, compare a fuller studio such as Coflow or Kajabi." },
      { q: "Does Stan Store take a cut of sales?", a: "Stan's help centre says Stan earns 0% from transactions. Stripe and PayPal still charge processing fees." },
      { q: "What is a Stan Store alternative with a free plan?", a: "Coflow publishes a free Starter plan. Beacons and Linktree also publish free plans, with limits. Gumroad has no monthly fee and charges per sale." },
    ],
    related: [
      { label: "Coflow vs Kajabi", path: "/compare/kajabi" },
      { label: "Kajabi alternatives", path: "/alternatives/kajabi" },
      { label: "Coflow home", path: "/" },
    ],
  },
];

export function getCompareLanding(path: string): CompareLanding | null {
  return COMPARE_PAGES.find((page) => page.path === path) ?? null;
}
