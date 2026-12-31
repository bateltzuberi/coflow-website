import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as pause } from "node:timers/promises";
import { SOLUTION_SLUGS, GUIDE_SLUGS } from "../lib/discovery-content.ts";
import { isPreviewDeployment } from "../lib/indexing.ts";

const port = 3187;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], { stdio: ["ignore", "pipe", "pipe"] });
let output = "";
server.stdout.on("data", d => { output += d; });
server.stderr.on("data", d => { output += d; });
const paths = ["/", "/how-it-works", "/pricing", "/about", "/solutions", "/guides", ...SOLUTION_SLUGS.map(s => `/solutions/${s}`), ...GUIDE_SLUGS.map(s => `/guides/${s}`), "/terms", "/privacy", "/academy", "/academy/getting-started"];
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try { if ((await fetch(`${origin}/robots.txt`)).ok) { ready = true; break; } } catch { /* not listening yet */ }
    await pause(100);
  }
  assert.ok(ready, output);
  for (const locale of ["he", "en"]) {
    for (const path of paths) {
      const url = `/${locale}${path === "/" ? "" : path}`;
      const other = locale === "he" ? "en" : "he";
      const response = await fetch(origin + url, { headers: { "User-Agent": "OAI-SearchBot", Cookie: `locale=${other}`, "Accept-Language": other, "x-coflow-locale": other } });
      assert.equal(response.status, 200, url);
      const html = await response.text();
      assert.match(html, new RegExp(`<html[^>]*lang="${locale}"[^>]*dir="${locale === "he" ? "rtl" : "ltr"}"`), url);
      assert.ok(html.includes(`<link rel="canonical" href="https://coflow.social${url}"`), url);
      for (const lang of ["he", "en", "x-default"]) assert.ok(html.includes(`hrefLang="${lang}"`), `${url}: ${lang}`);
      const enUrl = `https://coflow.social/en${path === "/" ? "" : path}`;
      assert.ok(html.includes(`hrefLang="x-default" href="${enUrl}"`), `${url}: x-default`);
      if (locale === "en") {
        const meta = [...html.matchAll(/<(?:title|meta)[^>]*(?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)"[^>]*>|<title>[^<]*/gi)].map(m => m[0]).join(" ");
        assert.doesNotMatch(meta, /Rav Messer|Cardcom|Israeli card/i, `${url}: English meta stays global`);
      }
      assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${url}: one h1`);
      const visibleText = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, " ");
      const json = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
      assert.ok(json.some(s => s["@type"] === "Organization" && s.legalName === "SHEBOSSIT LTD"));
      for (const schema of json.filter(s => s["@type"] === "FAQPage")) {
        for (const question of schema.mainEntity) {
          assert.ok(visibleText.includes(question.name), `${url}: visible FAQ question`);
          assert.ok(visibleText.includes(question.acceptedAnswer.text.replace(/\s+/g, " ")), `${url}: visible FAQ answer`);
        }
      }
      assert.ok(!html.includes("Free forever for your first brand"));
      if (!["/terms", "/privacy"].includes(path) && !path.startsWith("/academy")) assert.doesNotMatch(html, /free trial|14.day|ימי ניסיון|ניסיון בחינם/i, `${url}: there is no trial`);
      assert.doesNotMatch(html, /studio\.coflow\.social\/(build|2027)/, `${url}: no link to /build or /2027`);
      if (!["/terms", "/privacy"].includes(path)) assert.ok(!html.includes(locale === "he" ? "בפיתוח" : "in development"), `${url}: courses are live`);
    }
  }
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  for (const path of paths) for (const locale of ["he", "en"]) assert.ok(sitemap.includes(`<loc>https://coflow.social/${locale}${path === "/" ? "" : path}</loc>`));
  for (const path of ["/en/blog", "/he/blog", "/en/blog/how-to-price-an-online-course-in-2027", "/en/blog/teachable-alternatives-2027", "/he/blog/how-to-price-a-digital-course-2027", "/he/blog/product-ladder-for-service-providers", "/en/compare/kajabi", "/en/alternatives/kajabi", "/en/alternatives/stan-store"]) assert.ok(sitemap.includes(`<loc>https://coflow.social${path}</loc>`), path);
  for (const path of paths) assert.ok(sitemap.includes(`hreflang="x-default" href="https://coflow.social/en${path === "/" ? "" : path}"`), `sitemap x-default ${path}`);
  const newsletter = await (await fetch(origin + "/en/academy/newsletter")).text();
  assert.doesNotMatch(newsletter.match(/<meta name="description" content="[^"]*"/)?.[0] ?? "", /Rav Messer/);
  const robots = await (await fetch(origin + "/robots.txt")).text();
  for (const agent of ["Googlebot", "Bingbot", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "OAI-SearchBot"]) assert.ok(robots.includes(`User-Agent: ${agent}`), agent);
  assert.ok(robots.includes("Sitemap: https://coflow.social/sitemap.xml"));
  assert.ok(!robots.includes("Disallow: /"));
  for (const [header, target] of [[undefined, "/en"], ["en-US", "/en"], ["he-IL", "/he"]]) {
    const r = await fetch(origin + "/", { redirect: "manual", headers: header ? { "Accept-Language": header } : {} });
    assert.equal(r.status, 302, `root ${header ?? "no language"}`);
    assert.ok(r.headers.get("location").endsWith(target), `root ${header ?? "no language"} -> ${target}`);
  }
  for (const path of ["/en", "/he"]) {
    const r = await fetch(origin + path, { redirect: "manual", headers: { "Accept-Language": path === "/en" ? "he-IL" : "en-US" } });
    assert.equal(r.status, 200, path);
  }
  const home = await (await fetch(origin + "/en")).text();
  assert.ok(home.includes('"@type":"Organization"') && home.includes('"name":"Coflow"') && home.includes('"url":"https://coflow.social/en"'));
  assert.ok(home.includes('"@type":"SoftwareApplication"') && home.includes('"applicationCategory":"BusinessApplication"') && home.includes('"operatingSystem":"Web"'));
  assert.ok(home.includes("<title>Coflow | All-in-one platform for coaches and course creators"));
  for (const path of ["/en/blog", "/he/blog", "/en/blog/how-to-price-an-online-course-in-2027", "/en/blog/all-in-one-vs-separate-tools-course-creators", "/en/blog/teachable-alternatives-2027", "/he/blog/how-to-price-a-digital-course-2027", "/he/blog/one-system-or-separate-tools", "/he/blog/product-ladder-for-service-providers", "/en/compare/kajabi", "/en/alternatives/kajabi", "/en/alternatives/stan-store"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`<link rel="canonical" href="https://coflow.social${path}"`), path);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${path}: one h1`);
    const json = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    assert.ok(json.some(s => s["@type"] === "BreadcrumbList"), `${path}: breadcrumbs`);
    if (path.startsWith("/en/blog/")) assert.ok(json.some(s => s["@type"] === "BlogPosting" && s.inLanguage === "en" && s.author?.name?.includes("Batel Tzuberi")), path);
    if (path.startsWith("/he/blog/")) assert.ok(json.some(s => s["@type"] === "BlogPosting" && s.inLanguage === "he"), path);
    if (path.includes("/compare/") || path.includes("/alternatives/")) assert.ok(json.some(s => s["@type"] === "FAQPage"), path);
  }
  assert.equal((await fetch(origin + "/he/blog")).status, 200);
  assert.ok((await (await fetch(origin + "/he")).text()).includes('href="/he/blog"'));
  const llms = await (await fetch(origin + "/llms.txt")).text();
  assert.ok(llms.includes("/en/blog/how-to-price-an-online-course-in-2027"));
  assert.ok(llms.includes("/en/blog/teachable-alternatives-2027"));
  assert.ok(llms.includes("/en/compare/kajabi"));
  assert.ok(llms.includes("/he/blog/how-to-price-a-digital-course-2027"));
  assert.ok(llms.includes("/he/blog/product-ladder-for-service-providers"));
  const llmsEn = await (await fetch(origin + "/en/llms.txt")).text();
  assert.equal(llms, llmsEn);
  assert.match(llms, /all-in-one platform for coaches, course creators and service providers/);
  for (const [old, target, status] of [["/solutions/crm?ref=email", "/he/solutions/crm?ref=email", 308], ["/en/join?ref=email", "/en?ref=email", 308], ["/en/waitlist", "/en#price", 307]]) {
    const r = await fetch(origin + old, { redirect: "manual" });
    assert.equal(r.status, status, old); assert.ok(r.headers.get("location").endsWith(target));
  }
  const deep = await (await fetch(origin + "/en/solutions/crm?ref=email")).text();
  assert.ok(deep.includes('href="/he/solutions/crm?ref=email"'));
  for (const path of ["/en/solutions/not-a-solution", "/he/guides/not-a-guide", "/fr/solutions/crm"]) {
    const r = await fetch(origin + path); assert.equal(r.status, 404, path);
  }
  const oldContext = process.env.CONTEXT;
  process.env.CONTEXT = "deploy-preview"; assert.equal(isPreviewDeployment(), true);
  process.env.CONTEXT = "branch-deploy"; assert.equal(isPreviewDeployment(), true);
  process.env.CONTEXT = "production"; assert.equal(isPreviewDeployment(), false);
  if (oldContext === undefined) delete process.env.CONTEXT; else process.env.CONTEXT = oldContext;
  console.log(`PASS: ${paths.length * 2} bilingual pages, metadata, visible FAQ schema, sitemap, search bots, redirects, 404s and preview detection.`);
} finally {
  server.kill("SIGTERM");
}
