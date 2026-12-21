import assert from "node:assert/strict";
import { test } from "node:test";
import { plan2027Redirect } from "./plan-2027-redirect.ts";

const S = "https://studio.coflow.social";

test("/2027 in any language goes to the studio's questionnaire with its query", () => {
  assert.equal(plan2027Redirect("/2027", "", S), "https://studio.coflow.social/2027");
  assert.equal(plan2027Redirect("/he/2027", "?revenue2026=150000", S), "https://studio.coflow.social/2027?revenue2026=150000");
  assert.equal(plan2027Redirect("/en/2027/", "?revenue2026=9", S), "https://studio.coflow.social/2027?revenue2026=9&lang=en");
  assert.equal(plan2027Redirect("/en/2027", "?lang=he", S), "https://studio.coflow.social/2027?lang=he");
});

test("nothing else is touched", () => {
  for (const p of ["/", "/he", "/2026", "/he/20271", "/academy/2027"]) assert.equal(plan2027Redirect(p, "", S), null);
});
