import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { SITE } from "@/lib/site";

// coflow.social/<name>: the short link of a channel run in Coflow's name (an
// Instagram or LinkedIn account someone manages for us). The Studio keeps
// those links: it is asked whether <name> is one, and if so the visitor is
// handed to its own /ref/<name>, which counts the click and sends her on to
// the page chosen for that link. Any other name is "not found", as before.
//
// The site's own pages (pricing, blog…) are matched before this one, and the
// Studio refuses a link that takes one of their names.

export const metadata: Metadata = { robots: { index: false, follow: false } };

const NAME = /^[a-z0-9][a-z0-9_-]{1,38}[a-z0-9]$/;

type Props = { params: Promise<{ link: string }> };

export default async function ChannelLinkPage({ params }: Props) {
  const name = decodeURIComponent((await params).link).toLowerCase();
  if (!NAME.test(name)) notFound();
  let status = 0;
  try {
    const res = await fetch(`${SITE.studioAppUrl}/api/ref-link/${name}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    status = res.status;
  } catch {
    // The Studio didn't answer: treated as "can't tell", below.
  }
  if (status === 404) notFound();
  // A channel's link, or the Studio couldn't say: a link someone shared must
  // not break, and the Studio sends a name it doesn't know to sign-up.
  redirect(`${SITE.studioAppUrl}/ref/${name}`);
}
