import assert from "node:assert/strict";
import { test } from "node:test";
import { languageSwitchPath, localeFromAcceptLanguage, localeFromPath, localizedPath, localeRoute } from "./locale-path.ts";

test("root follows Accept-Language; missing or non-Hebrew prefers English", () => {
  assert.equal(localeFromAcceptLanguage(null), "en");
  assert.equal(localeFromAcceptLanguage(""), "en");
  assert.equal(localeFromAcceptLanguage("en-US"), "en");
  assert.equal(localeFromAcceptLanguage("en-US,en;q=0.9"), "en");
  assert.equal(localeFromAcceptLanguage("he-IL"), "he");
  assert.equal(localeFromAcceptLanguage("he-IL,he;q=0.9,en;q=0.8"), "he");
  assert.equal(localeFromAcceptLanguage("en-US,he;q=0.8"), "en");
  assert.equal(localeFromAcceptLanguage("fr-FR,fr;q=0.9"), "en");
  assert.equal(localeRoute("/").redirect, "/en");
  assert.equal(localeRoute("/", "en-US").redirect, "/en");
  assert.equal(localeRoute("/", "he-IL").redirect, "/he");
  assert.equal(localeRoute(localeRoute("/", "he-IL").redirect).redirect, null);
  assert.equal(localeRoute(localeRoute("/", "en-US").redirect).redirect, null);
});
test("legacy URLs other than / still redirect once to Hebrew", () => {
  for (const path of ["/home", "/join"]) {
    assert.equal(localeRoute(path).redirect, "/he");
    assert.equal(localeRoute(localeRoute(path).redirect).redirect, null);
  }
  assert.equal(localeRoute("/academy/forms").redirect, "/he/academy/forms");
  assert.equal(localeRoute("/pricing").redirect, "/he/pricing");
  assert.equal(localeRoute("/blog").redirect, "/en/blog");
  assert.equal(localeRoute("/blog", "he-IL").redirect, "/he/blog");
  assert.equal(localeRoute("/compare/kajabi").redirect, "/en/compare/kajabi");
});
test("explicit language survives deep links and aliases", () => {
  assert.deepEqual(localeRoute("/en/academy/forms"), {locale:"en",path:"/academy/forms",redirect:null});
  assert.deepEqual(localeRoute("/he"), {locale:"he",path:"/",redirect:null});
  assert.deepEqual(localeRoute("/en", "he-IL"), {locale:"en",path:"/",redirect:null});
  assert.equal(localeRoute("/en/join").redirect, "/en");
  assert.equal(localeFromPath("/english"), null);
});
test("English-only pages switch to the Hebrew home", () => {
  assert.equal(languageSwitchPath("/en/blog", "he"), "/he/blog");
  assert.equal(languageSwitchPath("/en/blog/how-to-price-an-online-course-in-2027", "he"), "/he/blog");
  assert.equal(languageSwitchPath("/en/compare/kajabi", "he"), "/he");
  assert.equal(languageSwitchPath("/en/about", "he"), "/he/about");
});
test("language switch preserves deep paths and query/fragment", () => {
  assert.equal(localizedPath("/he/academy/forms?ref=email#answer", "en"), "/en/academy/forms?ref=email#answer");
  assert.equal(localizedPath("/en", "he"), "/he");
  assert.equal(localizedPath("/en?ref=email", "he"), "/he?ref=email");
});
test("localization never redirects assets, APIs or external links", () => {
  for (const path of ["/og/home-en.png", "/api/academy", "/_next/image", "https://studio.coflow.social/login", "//example.com", "#sales"]) {
    assert.equal(localizedPath(path, "en"), path);
  }
});
