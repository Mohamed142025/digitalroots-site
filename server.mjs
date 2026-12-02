import { createServer as createHttpServer } from "node:http";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};
const rateWindowMs = 15 * 60 * 1000;
const rateLimit = 12;
const rateBuckets = new Map();
const idempotency = new Map();
const maxRequestBytes = 24 * 1024;
const stringLimits = {
  fullName: 120, company: 160, email: 254, phone: 40, country: 80, industry: 100,
  companySize: 40, currentSystem: 160, challenge: 1200, contactPreference: 60,
  preferredLanguage: 40, notes: 1200
};
// The demo form is intentionally short: only these fields are mandatory.
const requiredFields = new Set(["fullName", "phone", "contactPreference", "preferredLanguage"]);
// The committed sitemap may hold absolute URLs; normalise to path-only templates.
const routeTemplate = readFileSync(resolve(root, "sitemap.xml"), "utf8")
  .replace(/(<loc>|href=")https?:\/\/[^/"<]+(?=\/)/g, "$1");
const localizedRoutes = new Set(
  [...routeTemplate.matchAll(/<loc>(\/[^<]+)<\/loc>/g)].map((match) => match[1])
);

function cleanText(value, max) {
  if (typeof value !== "string") return null;
  const clean = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!clean || clean.length > max || /<[^>]*>/.test(clean)) return null;
  return clean;
}

export function validateDemoRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid request body." };
  }
  if (body.website) return { ok: false, error: "Invalid request." };
  const request = {};
  for (const [key, max] of Object.entries(stringLimits)) {
    if (!requiredFields.has(key) && (body[key] == null || body[key] === "")) {
      request[key] = "";
      continue;
    }
    const cleaned = cleanText(body[key], max);
    if (!cleaned) return { ok: false, error: `Invalid or missing field: ${key}.` };
    request[key] = cleaned;
  }
  if ((request.phone.match(/\d/g) || []).length < 7 || !/^[+\d\s()-]+$/.test(request.phone)) {
    return { ok: false, error: "Invalid phone number." };
  }
  if (request.contactPreference === "Email" && !request.email) {
    return { ok: false, error: "An email address is required for email contact." };
  }
  if (request.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) {
    return { ok: false, error: "Invalid email address." };
  }
  for (const key of ["modules", "services"]) {
    const values = body[key] ?? [];
    if (!Array.isArray(values) || values.length > 14) {
      return { ok: false, error: `Invalid ${key}.` };
    }
    const cleaned = values.map((value) => cleanText(value, 100));
    if (cleaned.some((value) => !value) || new Set(cleaned).size !== cleaned.length) {
      return { ok: false, error: `Invalid ${key}.` };
    }
    request[key] = cleaned;
  }
  if (body.privacyConsent !== true) return { ok: false, error: "Privacy consent is required." };
  request.privacyConsent = true;
  return { ok: true, request };
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxRequestBytes) throw new Error("REQUEST_TOO_LARGE");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new Error("INVALID_JSON");
  }
}

function requestIp(request) {
  return request.socket.remoteAddress || "unknown";
}

function isGoogleHost(hostname) {
  return ["google.com", "googleusercontent.com"].some((domain) =>
    hostname === domain || hostname.endsWith(`.${domain}`)
  );
}

function publicOrigin() {
  try {
    const parsed = new URL(process.env.PUBLIC_ORIGIN);
    return parsed.protocol === "https:" ? parsed.origin : null;
  } catch {
    return null;
  }
}

function rateLimited(ip, now = Date.now()) {
  let bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.startedAt >= rateWindowMs) {
    bucket = { startedAt: now, count: 0 };
    rateBuckets.set(ip, bucket);
  }
  bucket.count += 1;
  if (rateBuckets.size > 5000) {
    for (const [key, value] of rateBuckets) {
      if (now - value.startedAt >= rateWindowMs) rateBuckets.delete(key);
    }
  }
  return bucket.count > rateLimit;
}

// Egypt time as plain text, e.g. "2026-12-01 | 10:47 PM". The separator stops Google Sheets
// from turning it into a date and swapping day and month in some locales.
export function sheetTimestamp(date = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: true
  }).formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day} | ${parts.hour}:${parts.minute} ${parts.dayPeriod}`;
}

// Short customer-facing reference; the sheet keeps the full UUID, whose first 6 characters match.
function publicReference(id, timestamp) {
  const day = timestamp.slice(0, 10).replaceAll("-", "");
  return `DR-${day}-${id.replaceAll("-", "").slice(0, 6).toUpperCase()}`;
}

async function forwardToSheets(request, response, body) {
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  const hookToken = process.env.DEMO_HOOK_TOKEN;
  if (!endpoint || !hookToken) {
    sendJson(response, 503, {
      success: false,
      error: "Demo request storage is not configured. Contact the site administrator."
    });
    return;
  }
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    sendJson(response, 503, { success: false, error: "Demo request storage is misconfigured." });
    return;
  }
  if (url.protocol !== "https:" || !isGoogleHost(url.hostname)) {
    sendJson(response, 503, { success: false, error: "Demo request storage must use the approved HTTPS Google endpoint." });
    return;
  }

  const key = request.headers["idempotency-key"];
  if (typeof key !== "string" || !/^[0-9a-f-]{36}$/i.test(key)) {
    sendJson(response, 400, { success: false, error: "A valid submission key is required." });
    return;
  }
  const digest = createHash("sha256").update(JSON.stringify(body)).digest("hex");
  const existing = idempotency.get(key);
  if (existing) {
    if (existing.digest !== digest) {
      sendJson(response, 409, { success: false, error: "This submission key belongs to different form data." });
      return;
    }
    if (existing.result) {
      sendJson(response, 200, existing.result);
      return;
    }
    sendJson(response, 409, { success: false, error: "This submission is already being processed." });
    return;
  }
  idempotency.set(key, { digest, result: null });
  if (idempotency.size > 5000) idempotency.delete(idempotency.keys().next().value);

  const payload = {
    ...body,
    submissionId: key,
    timestamp: sheetTimestamp(),
    hookToken
  };
  try {
    const timeoutSignal = AbortSignal.timeout(12000);
    let sheetResponse = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: timeoutSignal,
      redirect: "manual"
    });
    for (let count = 0; count < 3 && sheetResponse.status >= 300 && sheetResponse.status < 400; count += 1) {
      const location = sheetResponse.headers.get("location");
      if (!location) break;
      const destination = new URL(location, url);
      if (destination.protocol !== "https:" || !isGoogleHost(destination.hostname)) {
        throw new Error("The spreadsheet endpoint redirected to an unapproved host.");
      }
      sheetResponse = await fetch(destination, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: timeoutSignal,
        redirect: "manual"
      });
    }
    const result = await sheetResponse.json().catch(() => null);
    if (!sheetResponse.ok || !result?.success || result.submissionId !== payload.submissionId) {
      idempotency.delete(key);
      sendJson(response, 502, {
        success: false,
        error: "The spreadsheet did not confirm this submission. Please retry."
      });
      return;
    }
    const confirmed = {
      success: true,
      submissionId: payload.submissionId,
      reference: publicReference(payload.submissionId, payload.timestamp)
    };
    idempotency.set(key, { digest, result: confirmed });
    sendJson(response, 200, confirmed);
  } catch (error) {
    idempotency.delete(key);
    const timeout = error?.name === "TimeoutError" || error?.name === "AbortError";
    sendJson(response, timeout ? 504 : 502, {
      success: false,
      error: timeout
        ? "The spreadsheet request timed out; no confirmation was received."
        : "The spreadsheet could not be reached; no confirmation was received."
    });
  }
}

const imageTypes = new Set([".png", ".jpg", ".jpeg", ".webp", ".woff2"]);
const gzipTypes = new Set([".js", ".css", ".svg"]);
const gzipCache = new Map();

// Only these paths are public. Everything else in the repository (.git, server
// code, deploy files, README, tests) must never be served.
const publicFiles = new Set(["/styles.css", "/app.js", "/site-data.js"]);
const publicDirs = ["/assets/", "/System/", "/digital-roots-solutions-logo/", "/ar/", "/en/"];
function isPublicPath(pathname) {
  if (pathname.split("/").some((part) => part.startsWith("."))) return false;
  return publicFiles.has(pathname) || publicDirs.some((dir) => pathname.startsWith(dir));
}

// Branded not-found page (prerendered by tools/prerender.mjs) with a real 404 status.
function sendNotFound(response, lang = "ar") {
  const page = resolve(root, lang === "en" ? "404-en.html" : "404.html");
  if (!existsSync(page)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  createReadStream(page).pipe(response);
}

function preferredLanguage(request) {
  const header = String(request.headers["accept-language"] || "").toLowerCase();
  const ar = header.indexOf("ar");
  const en = header.indexOf("en");
  return en !== -1 && (ar === -1 || en < ar) ? "en" : "ar";
}

function serveStatic(request, response, pathname, fallbackToApp = false, status = 200) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }
  const requested = decoded === "/" ? "/index.html" : decoded;
  const filePath = resolve(root, `.${requested}`);
  if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  const isFile = existsSync(filePath) && statSync(filePath).isFile();
  const target = isFile ? filePath : fallbackToApp ? resolve(root, "index.html") : null;
  if (!target || !existsSync(target)) {
    sendNotFound(response, decoded.startsWith("/en/") ? "en" : "ar");
    return;
  }
  const ext = extname(target).toLowerCase();
  const { size, mtimeMs } = statSync(target);
  const etag = `W/"${size.toString(16)}-${Math.round(mtimeMs).toString(16)}"`;
  // Pages, scripts and styles are revalidated on every visit, so a deploy shows at once.
  const cacheControl = imageTypes.has(ext) ? "public, max-age=604800" : "no-cache";
  if (status === 200 && request.headers["if-none-match"] === etag) {
    response.writeHead(304, { ETag: etag, "Cache-Control": cacheControl, Vary: "Accept-Encoding" });
    response.end();
    return;
  }
  const gzip = gzipTypes.has(ext) && /\bgzip\b/.test(String(request.headers["accept-encoding"] || ""));
  response.writeHead(status, {
    "Content-Type": mime[ext] || "application/octet-stream",
    "Cache-Control": cacheControl,
    ETag: etag,
    Vary: "Accept-Encoding",
    ...(gzip ? { "Content-Encoding": "gzip" } : {}),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
  });
  if (gzip) {
    let cached = gzipCache.get(target);
    if (cached?.etag !== etag) {
      cached = { etag, body: gzipSync(readFileSync(target)) };
      gzipCache.set(target, cached);
    }
    response.end(cached.body);
    return;
  }
  createReadStream(target).pipe(response);
}

export function createAppServer() {
  return createHttpServer(async (request, response) => {
    const url = new URL(request.url || "/", "http://localhost");
    // One address per page: www goes to the main domain.
    const mainOrigin = publicOrigin();
    if (mainOrigin && (request.method === "GET" || request.method === "HEAD")
      && String(request.headers.host || "").toLowerCase() === `www.${new URL(mainOrigin).host}`) {
      response.writeHead(301, { Location: `${mainOrigin}${url.pathname}${url.search}`, "Cache-Control": "public, max-age=3600" });
      response.end();
      return;
    }
    if (request.method === "GET" && url.pathname === "/api/health") {
      sendJson(response, 200, { ok: true, sheetsConfigured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL && process.env.DEMO_HOOK_TOKEN) });
      return;
    }
    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/sitemap.xml") {
      const origin = publicOrigin();
      if (!origin) {
        response.writeHead(503, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        response.end("Set PUBLIC_ORIGIN to the production HTTPS site origin before serving the sitemap.");
        return;
      }
      const output = routeTemplate
        .replaceAll("<loc>/", `<loc>${origin}/`)
        .replaceAll('href="/', `href="${origin}/`);
      response.writeHead(200, { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" });
      response.end(output);
      return;
    }
    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/robots.txt") {
      const origin = publicOrigin();
      if (!origin) {
        response.writeHead(503, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        response.end("Set PUBLIC_ORIGIN to the production HTTPS site origin before serving robots.txt.");
        return;
      }
      const robots = readFileSync(resolve(root, "robots.txt"), "utf8").replace("{{PUBLIC_ORIGIN}}", origin);
      response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" });
      response.end(robots);
      return;
    }
    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/") {
      // Keep the query string: ad links carry utm_* and click identifiers.
      // Permanent, so search engines treat /ar/ (not the bare domain) as the page to index.
      response.writeHead(301, { Location: `/ar/${url.search}`, "Cache-Control": "public, max-age=3600" });
      response.end();
      return;
    }
    if (url.pathname === "/api/demo-requests") {
      if (request.method !== "POST") {
        sendJson(response, 405, { success: false, error: "Method not allowed." });
        return;
      }
      if (rateLimited(requestIp(request))) {
        sendJson(response, 429, { success: false, error: "Too many requests. Please wait and try again." });
        return;
      }
      let body;
      try {
        body = await readJson(request);
      } catch (error) {
        const tooLarge = error.message === "REQUEST_TOO_LARGE";
        sendJson(response, tooLarge ? 413 : 400, {
          success: false,
          error: tooLarge ? "Request is too large." : "Invalid JSON request."
        });
        return;
      }
      const validation = validateDemoRequest(body);
      if (!validation.ok) {
        sendJson(response, 400, { success: false, error: validation.error });
        return;
      }
      await forwardToSheets(request, response, validation.request);
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end();
      return;
    }
    if (/^\/(?:ar|en)(?:\/|$)/.test(url.pathname) && !url.pathname.endsWith("/")) {
      response.writeHead(308, { Location: `${url.pathname}/${url.search}`, "Cache-Control": "public, max-age=86400" });
      response.end();
      return;
    }
    if (/^\/(?:ar|en)(?:\/|$)/.test(url.pathname)) {
      if (!localizedRoutes.has(url.pathname)) {
        sendNotFound(response, url.pathname.startsWith("/en/") ? "en" : "ar");
        return;
      }
      // Each route has its own prerendered page; fall back to the generic shell if it is missing.
      const own = `${url.pathname}index.html`;
      serveStatic(request, response, existsSync(resolve(root, `.${own}`)) ? own : url.pathname, true);
      return;
    }
    // Old or shared links without a language prefix (/privacy, /request-demo, ...):
    // send them to the visitor's language version when that page exists.
    const bare = url.pathname.replace(/\/+$/, "");
    if (bare && !extname(bare)) {
      const lang = preferredLanguage(request);
      const candidate = `/${lang}${bare}/`;
      if (localizedRoutes.has(candidate)) {
        response.writeHead(301, { Location: `${candidate}${url.search}`, "Cache-Control": "public, max-age=3600", Vary: "Accept-Language" });
        response.end();
        return;
      }
    }
    if (!isPublicPath(url.pathname)) {
      sendNotFound(response, preferredLanguage(request));
      return;
    }
    serveStatic(request, response, url.pathname);
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const port = Number(process.env.PORT || 3000);
  createAppServer().listen(port, "0.0.0.0", () => {
    console.log(`Digital Roots Solutions listening on port ${port}`);
  });
}
