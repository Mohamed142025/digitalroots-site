// Writes a complete static HTML file for every route in sitemap.xml, plus the
// branded 404 pages, by running the real app.js render() in a minimal fake DOM.
// Crawlers and link-preview bots (WhatsApp, Facebook) do not run JavaScript, so
// each page needs its own title, description, canonical, Open Graph tags,
// hreflang, lang/dir and visible content in the raw HTML.
//
// Usage: node tools/prerender.mjs   (run after editing app.js, site-data.js or sitemap.xml)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://digitalroots.pro";
const appSource = readFileSync(resolve(root, "app.js"), "utf8");
const dataSource = readFileSync(resolve(root, "site-data.js"), "utf8");
const shell = readFileSync(resolve(root, "tools/shell.html"), "utf8");

const escAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const unescapeHtml = (value) => value.replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// Minimal element stand-in: records the properties app.js sets.
function element(tag = "div") {
  const attrs = {};
  return {
    tagName: tag.toUpperCase(), attrs, innerHTML: "", textContent: "", content: "", href: "",
    dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute(name, value) { attrs[name] = String(value); },
    getAttribute(name) { return attrs[name] ?? null; },
    append() {}, appendChild() {}, remove() {}, addEventListener() {},
    querySelector: () => null, querySelectorAll: () => []
  };
}

function renderRoute(pathname) {
  const head = {};
  const appEl = element();
  const skip = element("a");
  const documentStub = {
    title: "",
    documentElement: element("html"),
    head: { append(node) { head[node.id || node.rel || node.attrs?.property || Math.random()] = node; } },
    body: element("body"),
    getElementById: (id) => (id === "app" ? appEl : null),
    querySelector(selector) {
      if (selector === ".skip-link") return skip;
      return (head[selector] ??= element("meta"));
    },
    querySelectorAll: () => [],
    createElement: element,
    addEventListener() {}
  };
  const url = new URL(pathname, ORIGIN);
  const windowStub = {
    __PRERENDER__: true,
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {},
    localStorage: { getItem: () => null, setItem() {} },
    sessionStorage: { getItem: () => null, setItem() {} }
  };
  const context = {
    window: windowStub, document: documentStub, location: url,
    URL, navigator: { userAgent: "prerender" }, console,
    matchMedia: windowStub.matchMedia, addEventListener() {}, setTimeout, clearTimeout,
    requestAnimationFrame: () => 0, IntersectionObserver: class { observe() {} disconnect() {} }
  };
  windowStub.document = documentStub;
  windowStub.location = url;
  vm.createContext(context);
  vm.runInContext(dataSource, context, { filename: "site-data.js" });
  vm.runInContext(appSource, context, { filename: "app.js" });
  const description = documentStub.querySelector('meta[name="description"]').content;
  return { title: documentStub.title, description, body: appEl.innerHTML, skip: skip.textContent };
}

function page(pathname, { canonicalPath, alternates = true, noindex = false } = {}) {
  const lang = pathname.startsWith("/en/") ? "en" : "ar";
  const rtl = lang === "ar";
  const { title, description, body, skip } = renderRoute(pathname);
  if (!body.includes("<h1")) throw new Error(`No <h1> rendered for ${pathname}`);
  const suffix = pathname.replace(/^\/(ar|en)\//, "");
  const image = `${ORIGIN}/assets/og/og-${lang}.png`;
  const tags = [
    `<title>${escAttr(title)}</title>`,
    `<meta name="description" content="${escAttr(description)}">`,
    noindex ? `<meta name="robots" content="noindex">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Digital Roots Solutions">`,
    `<meta property="og:title" content="${escAttr(title)}">`,
    `<meta property="og:description" content="${escAttr(description)}">`,
    `<meta property="og:locale" content="${rtl ? "ar_EG" : "en_US"}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`
  ];
  if (canonicalPath) {
    tags.push(`<meta property="og:url" content="${ORIGIN}${canonicalPath}">`);
    tags.push(`<link rel="canonical" href="${ORIGIN}${canonicalPath}">`);
  }
  if (alternates) {
    // Only languages the page exists in (most articles are Arabic only).
    const langs = ["ar", "en"].filter((l) => routeSet.has(`/${l}/${suffix}`));
    for (const l of langs) tags.push(`<link rel="alternate" hreflang="${l}" href="${ORIGIN}/${l}/${suffix}">`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/${langs.includes("ar") ? "ar" : "en"}/${suffix}">`);
  }
  const orgId = `${ORIGIN}/#organization`;
  const graph = [
    {
      "@type": "Organization", "@id": orgId, name: "Digital Roots Solutions", alternateName: "Digital Roots",
      url: `${ORIGIN}/`, logo: `${ORIGIN}/digital-roots-solutions-logo/png/app-icon.png`,
      telephone: "+201001935187", areaServed: { "@type": "Country", name: "Egypt" },
      founder: { "@type": "Person", name: rtl ? "محمد سيد" : "Mohamed Sayed" },
      contactPoint: { "@type": "ContactPoint", telephone: "+201001935187", contactType: "sales", availableLanguage: ["ar", "en"] },
      sameAs: ["https://www.facebook.com/profile.php?id=61584516176930"]
    },
    { "@type": "WebSite", "@id": `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: "Digital Roots", publisher: { "@id": orgId } }
  ];
  if (canonicalPath) {
    const pageUrl = `${ORIGIN}${canonicalPath}`;
    // The trail mirrors the breadcrumb that visitors see.
    const trail = body.match(/<nav class="breadcrumbs"[\s\S]*?<\/nav>/)?.[0] ?? "";
    const crumbs = [...trail.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => ({
      name: unescapeHtml(item.replace(/<[^>]+>/g, "").trim()), href: item.match(/href="([^"]+)"/)?.[1]
    }));
    if (crumbs.length > 1) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(({ name, href }, index) => ({
          "@type": "ListItem", position: index + 1, name, item: href ? `${ORIGIN}${href}` : pageUrl
        }))
      });
    }
    // Questions shown on the page, so search engines can read them as an FAQ.
    const questions = [...body.matchAll(/<details class="faq-item"><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
    if ((suffix === "factory-erp/" || suffix === "trade-erp/") && questions.length) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: questions.map(([, q, a]) => ({ "@type": "Question", name: unescapeHtml(q), acceptedAnswer: { "@type": "Answer", text: unescapeHtml(a) } }))
      });
    }
    const published = body.match(/<article class="post" data-published="([\d-]+)"/)?.[1];
    if (published) {
      graph.push({
        "@type": "Article", headline: crumbs.at(-1).name, description, url: pageUrl, inLanguage: lang,
        datePublished: published, dateModified: published, image: image,
        author: { "@id": orgId }, publisher: { "@id": orgId }, mainEntityOfPage: pageUrl
      });
    }
    if (/^services\/./.test(suffix)) {
      graph.push({
        "@type": "Service", name: crumbs.at(-1).name, description, url: pageUrl,
        provider: { "@id": orgId }, areaServed: { "@type": "Country", name: "Egypt" }
      });
    }
  }
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  tags.push(`<script type="application/ld+json" id="site-structured-data">${ld}</script>`);
  return shell
    .replace("{{LANG}}", lang)
    .replace("{{DIR}}", rtl ? "rtl" : "ltr")
    .replace("{{HEAD}}", () => tags.filter(Boolean).join("\n  "))
    .replace("{{ROUTE}}", `${lang}/${suffix.replace(/\/$/, "")}`)
    .replace("{{SKIP}}", escAttr(skip))
    .replace("{{APP}}", () => body);
}

const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>(?:https?:\/\/[^/<]+)?(\/[^<]+)<\/loc>/g)].map((m) => m[1]);
if (routes.length < 2) throw new Error("No routes found in sitemap.xml");
const routeSet = new Set(routes);
for (const route of routes) {
  const target = resolve(root, `.${route}index.html`);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page(route, { canonicalPath: route }));
}
// Branded 404 pages, served by server.mjs with a real 404 status.
writeFileSync(resolve(root, "404.html"), page("/ar/__not-found__/", { alternates: false, noindex: true }));
writeFileSync(resolve(root, "404-en.html"), page("/en/__not-found__/", { alternates: false, noindex: true }));

// Stamp lastmod on every sitemap entry.
const today = new Date().toISOString().slice(0, 10);
const stamped = sitemap
  .replace(/<lastmod>[^<]*<\/lastmod>/g, "")
  .replace(/(<loc>[^<]+<\/loc>)/g, `$1<lastmod>${today}</lastmod>`);
writeFileSync(resolve(root, "sitemap.xml"), stamped);
console.log(`Prerendered ${routes.length} routes + 2 not-found pages; sitemap lastmod ${today}.`);
