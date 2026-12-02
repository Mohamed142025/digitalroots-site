# Digital Roots Solutions website

A bilingual Arabic-first website for Digital Roots Solutions. It uses a small vanilla JavaScript front end and a dependency-free Node.js server. The design follows the supplied forest-green/emerald/sand brand palette and uses the supplied logo files and ERPNext screenshots. The "living garden" art direction pairs the brand greens with warm sun, lilac and sky accents: a generative canvas of glowing roots in the home hero (click to plant new roots), an orbiting module "world" around the animated brand mark, aurora light, glass surfaces, a module marquee and bento grid, spotlight/tilt cards, magnetic buttons, a scroll-drawn process path, count-ups for the real module/service counts and a circular theme-switch transition. Inner pages use a glowing orb scene with page-specific labels. Typography is Readex Pro (Arabic + Latin) and JetBrains Mono, self-hosted in `assets/fonts` (SIL Open Font License, see `assets/fonts/OFL.txt`). Reduced-motion preferences disable ambient animation, and the canvas pauses when off-screen. These illustrations are artwork, not ERPNext screenshots.

## Rooty, the mascot

Rooty (روتي) is the tree-root brand mascot. Transparent WebP cut-outs of the 12 supplied poses (source JPGs in `Character/`) live in `assets/rooty/`, with small round head images for the cursor. He appears in the home hero (click him to change pose and line), beside home sections, in service heroes, the demo form, the CTA band and the 404 page. On mouse devices a Rooty head follows the cursor and reacts on hover and click; every click releases a small burst of leaves and light. Sounds are synthesized with the Web Audio API (no audio files), play only after a user gesture, and can be muted with the speaker button in the header (remembered per browser). Reduced-motion preferences disable the mascot animations and bursts.

## Run locally

Requirements: Node.js 20 or newer.

```powershell
npm test
$env:PORT = "3000"
node server.mjs
```

Open `http://localhost:3000/ar/` or `http://localhost:3000/en/`. Localized module pages, service pages, and the demo form are served by the same application. No npm packages are required.

To publish the site, deploy the Node server behind HTTPS at the chosen host and configure `PUBLIC_ORIGIN` to the production origin, such as `https://www.example.com` (replace the example with the actual domain). `/sitemap.xml` is generated with absolute canonical URLs from this setting. Do not publish the repository's `.env` file.

## Google Sheets demo-request integration

The adapter is implemented, but **no live Google Sheet or deployment credentials were supplied**. The form deliberately displays an error instead of success until it receives an acknowledged write. Configure the external pieces before representing submissions as operational.

1. Create a dedicated Google Sheet. Restrict editor access to the people who need to handle demo requests. Create a tab named `Demo Requests` or choose another name in script properties.
2. In Google Sheets, open **Extensions → Apps Script** and paste the contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
3. In Apps Script **Project Settings → Script Properties**, set:
   - `SPREADSHEET_ID`: the ID between `/d/` and `/edit` in the sheet URL.
   - `SHEET_NAME`: `Demo Requests` (optional; this is the default).
   - `DEMO_HOOK_TOKEN`: a long, randomly generated secret.
4. Deploy the script as a **Web app** that executes as the sheet owner. If the deployment policy allows it, set access to **Anyone** so the website server can call it without a visitor's Google login; the URL is then publicly reachable, but the script checks the shared token before touching the sheet. If policy forbids public execution, use a different server-side Google-authenticated adapter rather than exposing staff credentials. The token belongs only in server-side environment settings and Apps Script Script Properties; never put it in browser JavaScript or commit it.
5. Configure the website server's environment:
   - `GOOGLE_APPS_SCRIPT_URL`: the deployed `/exec` URL.
   - `DEMO_HOOK_TOKEN`: the same token as the Apps Script property.
   - `PUBLIC_ORIGIN`: the production HTTPS origin.
6. Redeploy the Node server and Apps Script after changes. Confirm `/api/health` reports `sheetsConfigured: true`, then submit a real test request and verify the response reference and matching row in the restricted sheet. Delete test personal data afterward and document the retention policy.

The demo form is deliberately short: only name, phone (or WhatsApp) and consent are required; email is requested only when the visitor chooses email contact, and company, interests and a message are optional. Unused sheet columns stay blank. The server validates required values, limits field sizes, requires consent, rate-limits requests, rejects honeypot submissions, uses a submission idempotency key, and proxies writes server-side. The Apps Script validates again, serializes writes, records a server timestamp and submission reference, escapes formula-like cell values, and has a short duplicate guard. Do not treat this integration as live until the real authorized submission test succeeds. The in-memory rate limit and duplicate cache are process-local; use a shared store or gateway controls if the deployment runs multiple server instances.

Suggested sheet columns, in order:

`Timestamp, Submission ID, Full Name, Company, Email, Phone, Country, Industry, Company Size, Interested Modules, Requested Services, Current System, Business Challenge, Contact Preference, Preferred Language, Notes, Privacy Consent, Submission Status`

### Local environment setup

Copy `.env.example` to `.env` only on a trusted development machine and keep secrets out of version control. Node does not implicitly load `.env`; export the variables in the process manager/hosting platform or launch Node with a supported `--env-file` option. Use a distinct development sheet and token.

## Capability and content boundaries

- Fourteen ERPNext module pages and ten service pages are available in both Arabic (default, RTL) and English (LTR). Content distinguishes core behavior, configuration, third-party dependencies and custom development; version, country and installed-app caveats are called out.
- Technical descriptions were checked against official Frappe references, including [ERPNext](https://docs.frappe.io/erpnext), [Frappe Framework](https://docs.frappe.io/framework), and [Frappe HR](https://docs.frappe.io/hr). The exact product release and deployment still need technical validation for each implementation.
- Frappe HR is described separately from ERPNext. Leave and attendance are explained as configurable HRMS workflows. Permission/overtime request forms and all approval hierarchies are not assumed to be native. Frappe HR's mobile application is not described as a custom PWA; no public employee-PWA-to-ERPNext API, login, session, or offline feature has been implemented here. Those require an approved API/authentication design, role-level access, and security testing.
- The screenshots under [`System/`](./System/) were supplied with the project and are labelled as such. The site does not claim its CSS artwork to be an ERPNext screen.
- No Google Sheet, endpoint, real submission, deployment, ERPNext credentials, email address, office address, testimonials, customer statistics or customer logos were supplied. The website does not invent them.
- The supplied phone, WhatsApp and Facebook links are used; there is no email contact field for the business.

## Quality checklist

- [x] Arabic default, RTL, English LTR and equivalent-page language switcher.
- [x] Persistent light/dark toggle initialized from saved preference or system setting.
- [x] Responsive navigation, forms, content cards and supplied screenshots.
- [x] Cinematic home and module/service heroes with lightweight original isometric SVG artwork and reduced-motion behavior.
- [x] Reduced-motion rules; semantic navigation, keyboard focus and labelled validation.
- [x] 14 module routes, ten service routes, privacy page, canonical/hreflang metadata, structured organization metadata, `robots.txt` and configured absolute sitemap route.
- [x] Same-origin demo API, server validation, explicit unconfigured/failure responses, no frontend credentials.
- [x] WhatsApp, telephone and supplied Facebook links.
- [ ] Configure and test the actual Google Sheet, Apps Script permissions, production HTTPS host and live submission.
- [ ] Validate the actual ERPNext/Frappe HR release, locale, payroll rules, approval policies and country-specific tax requirements with the implementation team.
- [ ] Implement and independently security-test an employee PWA/API integration if required; it is not part of this marketing site.
- [ ] Run a final production accessibility, contrast, keyboard, cross-device visual and Core Web Vitals review on the actual deployment.
