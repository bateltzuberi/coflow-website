
// The one address customers write to (owner, 2026-12-26). Every page prints this,
// never contact@shebossit.com, the mailbox it arrives in.
export const SUPPORT_EMAIL = "support@coflow.social";

export const SITE = {
  name: "Coflow",
  tagline: "The business behind your brand",
  url: "https://coflow.social",
  // Single app login URL (legacy). studioAppUrl is the canonical entry
  // point now — login + /start (the wizard) both live there.
  appUrl: "https://studio.coflow.social",
  studioAppUrl: "https://studio.coflow.social",
  // The Studio's diagnosis funnel. NOT a marketing CTA any more: while the
  // launch is invite-only it is a way around the code, and the app now
  // redirects anonymous visitors from it to /signup. Kept only so the constant
  // has one definition if it's ever needed again.
  wizardUrl: "https://studio.coflow.social/start",
  description:
    "Courses, bookings, payments, email, CRM and your website in one place, with AI built in. Free plan and 0% fees on sales.",
  // The share card, in the home page's design (public/og/home-{he,en}.png).
  // /og/default.png never existed, so every shared link went out with no image.
  ogImage: "/og/home-he.png",
  twitter: "@coflow",
} as const;

// Every Join button on the site leads to the plan cards on the home page
// (#price); a card's own button goes to the Studio's sign-up (lib/plans.ts).
export function planCardHref(locale: "he" | "en"): string {
  return `/${locale}#price`;
}

// The waitlist form is a real CRM form in the Studio (studio.coflow.social/f/…),
// so someone who leaves details lands in the same contacts table as everyone
// else. One per language (a form's questions are stored text in one language);
// same product and list. Embedded on /waitlist once the beta has closed.
export const WAITLIST_FORM_IDS = {
  he: "1a9f6927-25aa-46c0-b795-3784e29e3038",
  en: "ff0b4be5-2b20-4fc1-ac57-11a6326c66a8",
} as const;

export function formEmbedUrl(formId: string, locale: "he" | "en"): string {
  // ?lang tells the form which language to draw its own words in: inside our
  // iframe it can't read the studio's locale cookie.
  return `${SITE.studioAppUrl}/f/${formId}?lang=${locale}`;
}
