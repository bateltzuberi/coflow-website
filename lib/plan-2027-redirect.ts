/** coflow.social/2027 (any language prefix) is the studio's yearly planning
 *  questionnaire. Its query goes with it (revenue2026 from the home page
 *  card); an English page adds lang=en unless the link already says.
 *  Self-contained so node's test runner can load it on its own. */
export function plan2027Redirect(pathname: string, search: string, studio: string): string | null {
  const m = /^(?:\/(he|en))?\/2027\/?$/.exec(pathname);
  if (!m) return null;
  const q = new URLSearchParams(search);
  if (m[1] === "en" && !q.has("lang")) q.set("lang", "en");
  const qs = q.toString();
  return `${studio}/2027${qs ? `?${qs}` : ""}`;
}
