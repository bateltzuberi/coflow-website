import { redirect } from "next/navigation";

import { buildMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/dictionary";

// Where Join goes once the beta has closed (Thursday 2026-10-22, 20:00 Israel
// time). While sign-up is still open there is nothing to wait for, so the page
// sends the visitor on to the plan card — a temporary redirect, so it stops the
// moment the beta closes. The Studio's /join sends people here after the close.

export async function generateMetadata() {
  const locale = await getLocale();
  const t = getDict(locale).waitlist;
  return buildMetadata({ title: t.title, description: t.sub, path: "/waitlist", locale, noindex: true });
}

export default async function WaitlistPage() {
  const locale = await getLocale();
  // Sign-up is open again with the three plans (2026-11-25): the waitlist
  // page sends anyone who still has the link to the plans.
  redirect(`/${locale}#price`);
}
