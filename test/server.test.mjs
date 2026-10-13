import test from "node:test";
import assert from "node:assert/strict";
import { createAppServer, validateDemoRequest } from "../server.mjs";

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
  assert.equal(rootResponse.status, 302);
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
