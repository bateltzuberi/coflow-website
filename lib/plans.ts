import { SITE } from "@/lib/site";
import type { Locale } from "@/lib/locale-path";

// The plans, read from the Studio (studio.coflow.social/api/plans/public), the
// same source as its own plans page, so a price or a card line changes in one
// place. Never type a price here. If the Studio can't be read, or still answers
// without the free plan, callers leave the prices out rather than guess.

export type PlanLine = { strong: string | null; text: string; strongAfter: string | null; soon: boolean };

export type PublicPlans = {
  freePlan: { key: "free"; name: string; headline: string; per: string; lines: PlanLine[]; cta: string; terms: string };
  plans: {
    key: "starter" | "business" | "pro";
    name: string;
    headline: string;
    recommended: boolean;
    monthlyEur: number;
    yearlyEur: number;
    topLines: PlanLine[];
    listTitle: string;
    lines: PlanLine[];
    cta: string;
    terms: string;
  }[];
  labels: { monthly: string; yearly: string; twoMonthsFree: string; perMonth: string; perYear: string; recommended: string };
};

export async function readPlans(locale: Locale, revalidate = 300): Promise<PublicPlans | null> {
  try {
    const res = await fetch(`${SITE.studioAppUrl}/api/plans/public?lang=${locale}`, { next: { revalidate } });
    if (!res.ok) return null;
    const data = (await res.json()) as PublicPlans;
    return data.freePlan && data.plans?.length === 3 ? data : null;
  } catch {
    return null;
  }
}

/** The Studio's sign-up for the free Starter: opens an account, no card. */
export const freeSignupUrl = (locale: Locale) => `${SITE.studioAppUrl}/join?lang=${locale}&plan=free`;

/** The Studio's sign-up for a paid plan: an account, then the payment. It takes
 *  the plan and the cycle only, not an amount of emails. */
export const joinUrl = (locale: Locale, plan: PublicPlans["plans"][number]["key"], yearly: boolean) =>
  `${SITE.studioAppUrl}/join?lang=${locale}&plan=${plan}&cycle=${yearly ? "year" : "month"}`;

/** €1,234, and €82.50 rather than €82.5. */
export const eur = (v: number) => `€${v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
