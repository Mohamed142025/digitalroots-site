import test from "node:test";
import assert from "node:assert/strict";
import { request as httpRequest } from "node:http";
import { readFileSync } from "node:fs";
import { createAppServer, sheetTimestamp, validateDemoRequest } from "../server.mjs";

const validRequest = {
  fullName: "Amina Hassan",
  company: "Example Company",
  email: "amina@example.com",
  phone: "+201000000000",
  country: "Egypt",
  industry: "Distribution",
  companySize: "11–50",
  modules: ["Accounting"],
  services: ["ERPNext Implementation"],
  currentSystem: "",
  challenge: "Bring inventory and finance records together.",
  contactPreference: "Email",
  preferredLanguage: "English",
  notes: "",
  privacyConsent: true
};

test("validates required demo-request fields and consent", () => {
  assert.equal(validateDemoRequest(validRequest).ok, true);
  assert.equal(validateDemoRequest({ ...validRequest, privacyConsent: false }).ok, false);
  assert.equal(validateDemoRequest({ ...validRequest, email: "not-an-email" }).ok, false);
  assert.equal(validateDemoRequest({ ...validRequest, fullName: "<script>alert(1)</script>" }).ok, false);
  assert.equal(validateDemoRequest({ ...validRequest, phone: "" }).ok, false);
  assert.equal(validateDemoRequest({ ...validRequest, phone: "call me" }).ok, false);
});

test("accepts the short demo form with only name, phone and consent", () => {
  const shortForm = {
    fullName: "Amina Hassan", phone: "01001234567", contactPreference: "WhatsApp",
    preferredLanguage: "Arabic", company: "", email: "", country: "", industry: "", companySize: "",
    modules: [], services: [], currentSystem: "", challenge: "", notes: "", privacyConsent: true
  };
  assert.equal(validateDemoRequest(shortForm).ok, true);
  assert.equal(validateDemoRequest({ ...shortForm, contactPreference: "Email" }).ok, false);
  assert.equal(validateDemoRequest({ ...shortForm, contactPreference: "Email", email: "amina@example.com" }).ok, true);
  assert.equal(validateDemoRequest({ ...shortForm, privacyConsent: false }).ok, false);
});

test("serves localized routes through the single-page route fallback", async (t) => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(`${origin}/ar/erpnext-modules/hrms/`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(await response.text(), /id="app"/);
});

test("redirects the root to Arabic and preserves a branded not-found page status", async (t) => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const rootResponse = await fetch(origin, { redirect: "manual" });
  assert.equal(rootResponse.status, 301);
  assert.equal(rootResponse.headers.get("location"), "/ar/");
  const notFound = await fetch(`${origin}/en/unknown-page/`);
  assert.equal(notFound.status, 404);
  assert.match(await notFound.text(), /id="app"/);
});

test("does not report demo success when Google Sheets has not been configured", async (t) => {
  const oldUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const oldToken = process.env.DEMO_HOOK_TOKEN;
  delete process.env.GOOGLE_APPS_SCRIPT_URL;
  delete process.env.DEMO_HOOK_TOKEN;
  t.after(() => {
    if (oldUrl === undefined) delete process.env.GOOGLE_APPS_SCRIPT_URL;
    else process.env.GOOGLE_APPS_SCRIPT_URL = oldUrl;
    if (oldToken === undefined) delete process.env.DEMO_HOOK_TOKEN;
    else process.env.DEMO_HOOK_TOKEN = oldToken;
  });
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(`${origin}/api/demo-requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": "f4360f94-846d-4225-8a6c-0ea341651927"
    },
    body: JSON.stringify(validRequest)
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    success: false,
    error: "Demo request storage is not configured. Contact the site administrator."
  });
});

test("publishes an absolute sitemap only when the production origin is configured", async (t) => {
  const oldOrigin = process.env.PUBLIC_ORIGIN;
  process.env.PUBLIC_ORIGIN = "https://drs.example";
  t.after(() => {
    if (oldOrigin === undefined) delete process.env.PUBLIC_ORIGIN;
    else process.env.PUBLIC_ORIGIN = oldOrigin;
  });
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(`${origin}/sitemap.xml`);
  const sitemap = await response.text();
  assert.equal(response.status, 200);
  assert.match(sitemap, /<loc>https:\/\/drs\.example\/ar\/erpnext-modules\/hrms\/<\/loc>/);
  assert.match(sitemap, /hreflang="en" href="https:\/\/drs\.example\/en\/erpnext-modules\/hrms\/"/);
});

async function withServer(t) {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  return `http://127.0.0.1:${server.address().port}`;
}

test("serves each route's own prerendered HTML with page-specific metadata", async (t) => {
  const origin = await withServer(t);
  const ar = await (await fetch(`${origin}/ar/`)).text();
  const en = await (await fetch(`${origin}/en/`)).text();
  assert.notEqual(ar, en);
  assert.match(ar, /<html lang="ar" dir="rtl">/);
  assert.match(en, /<html lang="en" dir="ltr">/);
  assert.match(en, /<link rel="canonical" href="https:\/\/digitalroots\.pro\/en\/">/);
  assert.match(en, /og:image" content="https:\/\/digitalroots\.pro\//);
  const hr = await (await fetch(`${origin}/ar/erpnext-modules/hrms/`)).text();
  assert.match(hr, /<h1[\s>]/);
  assert.doesNotMatch(hr, /لا يوجد تكامل PWA|مقدمة من العميل/);
});

test("redirects unprefixed links to the visitor's language and 404s unknown paths with the branded page", async (t) => {
  const origin = await withServer(t);
  const privacy = await fetch(`${origin}/privacy`, { redirect: "manual" });
  assert.equal(privacy.status, 301);
  assert.equal(privacy.headers.get("location"), "/ar/privacy/");
  const english = await fetch(`${origin}/request-demo`, { redirect: "manual", headers: { "Accept-Language": "en-US,en;q=0.9" } });
  assert.equal(english.headers.get("location"), "/en/request-demo/");
  const missing = await fetch(`${origin}/xyz-123`);
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /<h1/);
});

test("never serves repository internals", async (t) => {
  const origin = await withServer(t);
  for (const path of ["/.git/config", "/.git/HEAD", "/server.mjs", "/README.md", "/package.json", "/deploy/digitalroots.service", "/google-apps-script/Code.gs", "/.env.example", "/test/server.test.mjs", "/tools/prerender.mjs", "/404.html"]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 404, path);
    assert.doesNotMatch(await response.text(), /createAppServer|repositoryformatversion|DEMO_HOOK_TOKEN/, path);
  }
  assert.equal((await fetch(`${origin}/styles.css`)).status, 200);
  assert.equal((await fetch(`${origin}/System/Screenshot%202026-10-13%20003019.png`)).status, 200);
});

test("keeps campaign parameters on the root redirect and serves the about page", async (t) => {
  const origin = await withServer(t);
  const root = await fetch(`${origin}/?utm_source=facebook&fbclid=abc`, { redirect: "manual" });
  assert.equal(root.headers.get("location"), "/ar/?utm_source=facebook&fbclid=abc");
  for (const lang of ["ar", "en"]) {
    const about = await fetch(`${origin}/${lang}/about/`);
    assert.equal(about.status, 200);
    assert.match(await about.text(), /mohamed-sayed-1000\.webp/);
  }
  assert.equal((await fetch(`${origin}/assets/team/mohamed-sayed-1000.webp`)).status, 200);
});

test("writes sheet times in Egypt time, including summer time and the next day", () => {
  assert.equal(sheetTimestamp(new Date("2026-12-01T20:47:49.537Z")), "2026-12-01 | 10:47 PM");
  assert.equal(sheetTimestamp(new Date("2026-12-01T22:05:00Z")), "2026-12-02 | 12:05 AM");
  assert.equal(sheetTimestamp(new Date("2026-07-01T09:00:00Z")), "2026-07-01 | 12:00 PM");
});

test("serves the Rooty page in both languages", async (t) => {
  const origin = await withServer(t);
  assert.match(await (await fetch(`${origin}/ar/rooty/`)).text(), /بحوث العمليات/);
  assert.match(await (await fetch(`${origin}/en/rooty/`)).text(), /Operations research/);
});

test("every internal link on every page opens", async (t) => {
  const origin = await withServer(t);
  const routes = [...readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8").matchAll(/<loc>https?:\/\/[^/]+([^<]+)/g)].map((m) => m[1]);
  const links = new Set(routes);
  for (const route of routes) {
    const page = await (await fetch(`${origin}${route}`)).text();
    for (const [, href] of page.matchAll(/<(?:a|img)[^>]+(?:href|src)="(\/[^"#?]*)/g)) links.add(href);
    for (const [, json] of page.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(json);
  }
  for (const link of links) {
    const response = await fetch(`${origin}${link}`);
    await response.arrayBuffer();
    assert.equal(response.status, 200, link);
  }
});

test("compresses scripts, revalidates them, and answers HEAD for robots", async (t) => {
  const origin = await withServer(t);
  const script = await fetch(`${origin}/app.js`, { headers: { "Accept-Encoding": "gzip" } });
  assert.equal(script.headers.get("content-encoding"), "gzip");
  assert.equal(await script.text(), readFileSync(new URL("../app.js", import.meta.url), "utf8"));
  const again = await fetch(`${origin}/app.js`, { headers: { "If-None-Match": script.headers.get("etag") } });
  assert.equal(again.status, 304);
  const oldOrigin = process.env.PUBLIC_ORIGIN;
  process.env.PUBLIC_ORIGIN = "https://drs.example";
  t.after(() => { if (oldOrigin === undefined) delete process.env.PUBLIC_ORIGIN; else process.env.PUBLIC_ORIGIN = oldOrigin; });
  assert.equal((await fetch(`${origin}/robots.txt`, { method: "HEAD" })).status, 200);
  const redirect = await new Promise((resolve, reject) => httpRequest(`${origin}/ar/about/?utm_source=x`, { headers: { Host: "www.drs.example" } }, resolve).on("error", reject).end());
  redirect.resume();
  assert.equal(redirect.statusCode, 301);
  assert.equal(redirect.headers.location, "https://drs.example/ar/about/?utm_source=x");
});

test("serves the factory page with its FAQ data and links to it from manufacturing", async (t) => {
  const origin = await withServer(t);
  const ar = await (await fetch(`${origin}/ar/factory-erp/`)).text();
  assert.match(ar, /<title>نظام ERP للمصانع في مصر/);
  assert.match(ar, /"@type":"FAQPage"/);
  assert.match(ar, /لوحات التوزيع الكهربائية/);
  assert.match(await (await fetch(`${origin}/en/factory-erp/`)).text(), /Factory ERP in Egypt/);
  assert.match(await (await fetch(`${origin}/ar/erpnext-modules/manufacturing/`)).text(), /href="\/ar\/factory-erp\/"/);
});

test("serves the trade page, the articles index and the article with its data", async (t) => {
  const origin = await withServer(t);
  const trade = await (await fetch(`${origin}/ar/trade-erp/`)).text();
  assert.match(trade, /<title>نظام ERP لشركات التوزيع والجملة في مصر/);
  assert.match(trade, /"@type":"FAQPage"/);
  const post = await (await fetch(`${origin}/ar/blog/product-cost/`)).text();
  assert.match(post, /"@type":"Article"/);
  assert.match(post, /1,320/);
  assert.match(post, /افتراضية/);
  assert.match(await (await fetch(`${origin}/en/blog/`)).text(), /How to calculate the real cost/);
  assert.equal((await fetch(`${origin}/ar/blog/not-a-post/`)).status, 404);
});

test("marks each prerendered page with its route so the browser can keep it", async (t) => {
  const origin = await withServer(t);
  assert.match(await (await fetch(`${origin}/ar/`)).text(), /<div id="app" data-prerendered="ar\/">/);
  assert.match(await (await fetch(`${origin}/en/blog/product-cost/`)).text(), /data-prerendered="en\/blog\/product-cost"/);
  assert.equal((await fetch(`${origin}/assets/rooty/rooty-wave-half.webp`)).status, 200);
});

test("serves Arabic-only articles without an English version or English alternate", async (t) => {
  const origin = await withServer(t);
  const ar = await (await fetch(`${origin}/ar/blog/reorder-point/`)).text();
  assert.match(ar, /"@type":"Article"/);
  assert.doesNotMatch(ar, /hreflang="en"/);
  assert.match(ar, /href="\/en\/blog\/" lang="en"/);
  assert.equal((await fetch(`${origin}/en/blog/reorder-point/`)).status, 404);
  const index = await (await fetch(`${origin}/ar/blog/`)).text();
  assert.equal((index.match(/class="blog-card"/g) || []).length + 1, 11);
});
