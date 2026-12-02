(() => {
  "use strict";

  const data = window.siteData;
  const pathParts = location.pathname.split("/").filter(Boolean);
  const lang = pathParts[0] === "en" ? "en" : "ar";
  // Paths outside /ar/ and /en/ only reach the browser as the 404 page.
  const unprefixed = pathParts[0] !== "ar" && pathParts[0] !== "en";
  let isNotFound = false;
  const rtl = lang === "ar";
  const t = (ar, en) => rtl ? ar : en;
  const choose = (pair) => pair?.[rtl ? 1 : 0] ?? "";
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const localPath = (suffix = "") => `/${lang}/${suffix ? `${suffix.replace(/^\/+|\/+$/g, "")}/` : ""}`;
  const currentSuffix = pathParts.slice(1).join("/");
  const otherLanguagePath = `/${rtl ? "en" : "ar"}/${currentSuffix ? `${currentSuffix}/` : ""}`;
  const phoneHref = "tel:+201001935187";
  // Meta Pixel and Google Analytics events. The base code in each page's <head> loads both
  // and sends the page view. No form values are passed to either.
  const gaEvents = { Lead: "generate_lead", Contact: "contact" };
  const track = (event) => {
    try { window.fbq?.("track", event); } catch {}
    try { window.gtag?.("event", gaEvents[event]); } catch {}
  };
  const whatsappHref = `https://wa.me/201551533177?text=${encodeURIComponent(rtl
    ? "مرحبًا، أود معرفة المزيد عن حلول ERPNext وحجز ديمو."
    : "Hello, I would like to learn more about your ERPNext solutions and book a demo.")}`;
  const facebookHref = "https://www.facebook.com/profile.php?id=61584516176930";
  const serviceBase = rtl ? "الخدمات" : "Services";
  const moduleBase = rtl ? "وحدات ERPNext" : "ERPNext modules";
  const route = currentSuffix.split("/");
  const type = route[0] === "services" ? "service" : route[0] === "erpnext-modules" ? "module" : route[0];
  const slug = route.at(-1);
  const module = type === "module" ? data.modules.find((item) => item.slug === slug) : null;
  const service = type === "service" && slug !== "services" ? data.services.find((item) => item.slug === slug) : null;

  const labels = {
    ar: {
      navHome: "الرئيسية", navServices: "الخدمات", navModules: "الوحدات", navContact: "اتصل بنا",
      navDemo: "احجز ديمو", navAbout: "من نحن", navRooty: "روتي AI", explore: "استكشف الحلول", servicesTitle: "خدماتنا",
      modulesTitle: "وحدات ERPNext", homeEyebrow: "حلول أعمال تنمو معك",
      homeTitle: "نظام ERP واحد لإدارة شركتك", homeLead: "نصمم وننفذ حلول ERPNext حول واقع أعمالك—من أول عملية وحتى رؤية أوضح للإدارة.",
      heroLines: ["نظام واحد يدير", "شركتك كلها."], heroShimmer: 1,
      heroLeadLive: "ننفّذ نظام ERPNext ونطوّره حسب طريقة عملك: المبيعات والمشتريات والمخازن والتصنيع والحسابات والموارد البشرية في مكان واحد، وندرّب فريقك على استخدامه.",
      heroPills: ["عربي أولًا", "نطاق واضح بلا مفاجآت", "تدريب حسب كل دور"], scrollCue: "اعرف المزيد",
      bentoEyebrow: "أربع عشرة وحدة، نظام واحد", bentoTitle: "كل جزء من شركتك له جذر هنا.", bentoLead: "اختر المجال الذي يؤلمك اليوم، وشاهد كيف يتصل بباقي العمل.",
      whyEyebrow: "لماذا نحن؟", whyTitle: "نبني أنظمة يحبها من يستخدمها.", whyLead: "لا قوالب جاهزة ولا وعود مبالغ فيها—بل طريقة عمل واضحة من اليوم الأول.",
      principles: [["نبدأ من الواقع", "نجلس مع فرقك ونرسم سير العمل الفعلي قبل أي إعداد أو تطوير."], ["نطاق بلا مفاجآت", "نفصل بوضوح بين ما يقدمه ERPNext قياسيًا وما يحتاج إعدادًا أو تطويرًا مخصصًا."], ["عربي أولًا", "محتوى وتدريب ودعم بالعربية والإنجليزية، بلغة يفهمها فريقك."], ["تبنٍّ حقيقي", "تدريب حسب الدور بسيناريوهات من عملك، حتى يصبح النظام عادة يومية."]],
      statLabels: ["وحدة ERPNext مشروحة", "خدمات مترابطة", "لغتان بالكامل"],
      homeCta: "احجز ديمو", modulesCta: "استكشف الوحدات", servicesCta: "كيف نساعدك",
      homeKicker: "Digital Roots Solutions", homeProof: "عمليات مترابطة. قرارات أوضح. فرق أكثر تمكّنًا.",
      journeysEyebrow: "من واقع التشغيل", journeysTitle: "ابدأ من سير العمل الذي تريد تحسينه.", journeysLead: "استكشف أمثلة عملية تربط التحدي اليومي بوحدات ERPNext ذات الصلة، ثم تعرّف على نطاق كل وحدة قبل اتخاذ القرار.", journeysScope: "أمثلة توضيحية؛ يعتمد توفر الخطوات على الإصدار والتطبيقات المثبتة والإعداد.", journeyModules: "الوحدات المرتبطة",
      sectionModules: "من المالية إلى أرض التشغيل", sectionServices: "من التخطيط إلى الدعم",
      sectionModulesLead: "ابدأ بالمشكلة التشغيلية، ثم اكتشف الوحدة التي تدعم سير عملها.",
      sectionServicesLead: "خدمات تنفيذ عملية من تحليل الاحتياج إلى دعم الاستخدام اليومي.",
      readMore: "اكتشف الوحدة", serviceMore: "تفاصيل الخدمة", related: "روابط ذات صلة",
      breadcrumbHome: "الرئيسية", breadcrumbModules: "وحدات ERPNext", breadcrumbServices: "الخدمات",
      whatItDoes: "ما الذي تقدمه الوحدة؟", problemTitle: "المشكلة التشغيلية", featureTitle: "كيف تعمل الميزات",
      workflowTitle: "مسار عمل واقعي", exampleTitle: "مثال من الأعمال", industryTitle: "قطاعات تستفيد",
      connectTitle: "تعمل مع", kpiTitle: "ما الذي يمكن متابعته؟", scopeTitle: "النطاق: أساسي أم إعداد أم تطوير؟",
      teamBenefitsTitle: "قيمة ملموسة لكل فريق", management: "للإدارة", operations: "لفريق التشغيل",
      faqTitle: "أسئلة شائعة", screenshotTitle: "لقطة من واجهة ERPNext",
      screenshotNote: "لقطة من نظام ERPNext فعلي، وليست تصميمًا تسويقيًا.",
      demoTitle: "لنبدأ من دورة عملك الفعلية.", demoLead: "شاركنا التحدي؛ ونناقش ملاءمة ERPNext والخطوات التالية دون افتراضات.",
      demoButton: "احجز ديمو", close: "إغلاق", themeDark: "الوضع الداكن", themeLight: "الوضع الفاتح",
      language: "English", menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة",
      footerLead: "جذور رقمية لعمليات أعمال مترابطة.", footerContact: "تواصل معنا",
      fieldRequired: "هذا الحقل مطلوب.", invalidEmail: "أدخل بريدًا إلكترونيًا صحيحًا.",
      selectOne: "اختر خيارًا واحدًا على الأقل.", consentRequired: "يجب الموافقة لمتابعة الإرسال.",
      sendRequest: "احجز الديمو", sending: "جارٍ إرسال طلبك…", successTitle: "وصلنا طلبك.",
      successBody: "تم تأكيد الإرسال.", errorTitle: "لم يتم إرسال الطلب.",
      errorBody: "تعذّر الاتصال الآن. بقيت بياناتك في النموذج؛ حاول مرة أخرى أو تواصل عبر واتساب.",
      privacy: "سياسة الخصوصية", officialDisclaimer: "تختلف الميزات حسب إصدار ERPNext/Frappe HR والتطبيقات المثبتة والبلد والإعداد. نتحقق من المتطلبات قبل اعتماد التصميم.",
      noPage: "الصفحة غير موجودة", backHome: "العودة للرئيسية", demoPageTitle: "احجز ديمو",
      demoPageIntro: "اترك اسمك ورقمك فقط، وسنتواصل معك لترتيب عرض توضيحي مجاني لـ ERPNext حول طريقة عملك.",
      serviceWorkflow: "كيف ننفذ العمل", servicesIntro: "عشر خدمات مترابطة لدعم قرار التنفيذ والتشغيل—بوضوح حول ما هو قياسي وما يتطلب تطويرًا.",
      modulesIntro: "أربع عشرة صفحة مستقلة تشرح دور الوحدة وسير العمل والاستخدام الواقعي. التوفر يتبع الإصدار والتطبيق والإعداد.",
      privacyTitle: "الخصوصية وحماية البيانات", privacyIntro: "نجمع البيانات التي ترسلها عبر نماذج الموقع حتى نتمكن من فهم احتياجك والرد عليك.",
      pwa: "تطبيق ويب تقدمي", native: "وظائف أساسية", config: "إعداد مدعوم", custom: "تطوير مخصص",
      privacyPara: "لا تُرسل بيانات النموذج إلا بعد موافقتك، وتُحفظ في سجل خاص لا يطّلع عليه إلا فريقنا المسؤول عن الرد. لا تضع بيانات سرية في النموذج. وإذا وصلت إلينا من إعلان أو موقع آخر، نحفظ على جهازك مصدر الزيارة، مثل اسم الحملة أو الموقع الذي جئت منه وأول صفحة زرتها، ولا نستخدمه بعد 30 يومًا. ولا نسجله مع بياناتك إلا إذا أرسلت النموذج. ونستخدم Meta Pixel لقياس أداء إعلاناتنا على فيسبوك وإنستجرام وتحسينها، وقد نعرض من خلاله إعلانات لمن زاروا الموقع. يسجّل زيارة الصفحات والضغط على واتساب أو الاتصال وإرسال النموذج، وتصل معه إلى Meta بيانات تقنية مثل عنوان IP ونوع المتصفح ورابط الصفحة ومعرّفات الكوكيز. ولا نرسل عبره اسمك أو رقمك أو محتوى طلبك. ونستخدم Google Analytics لفهم استخدام الموقع: يسجّل الصفحات التي تزورها ومصدر الزيارة وتفاعلك مع الصفحة، مثل التمرير والضغط على الروابط الخارجية وواتساب والاتصال ونجاح إرسال النموذج، ويستخدم الكوكيز وبيانات تقنية مثل نوع الجهاز والمتصفح والموقع الجغرافي التقريبي. ولا نرسل إليه اسمك أو رقمك أو محتوى طلبك.",
      privacyRetention: "نحتفظ ببيانات طلبك للتواصل معك بخصوصه فقط، ويمكنك طلب حذفها في أي وقت عبر الهاتف أو واتساب.",
      privacyContact: "للاستفسار عن معالجة الطلب استخدم رقم الهاتف أو واتساب المقدمين."
    },
    en: {
      navHome: "Home", navServices: "Services", navModules: "Modules", navContact: "Contact",
      navDemo: "Book a demo", navAbout: "About", navRooty: "Rooty AI", explore: "Explore solutions", servicesTitle: "Our services",
      modulesTitle: "ERPNext modules", homeEyebrow: "Business systems that grow with you",
      homeTitle: "One ERP system to run your business", homeLead: "We shape and implement ERPNext around the way your business runs—from the first transaction to clearer management insight.",
      heroLines: ["One system", "to run your", "whole business."], heroShimmer: 2,
      heroLeadLive: "We implement and tailor ERPNext to the way you work: sales, purchasing, stock, manufacturing, accounting and HR in one place, and we train your team to use it.",
      heroPills: ["Arabic-first", "Clear scope, no surprises", "Role-based training"], scrollCue: "Learn more",
      bentoEyebrow: "Fourteen modules, one system", bentoTitle: "Every part of your company has a root here.", bentoLead: "Pick the area that hurts today and see how it connects to the rest of the business.",
      whyEyebrow: "Why Digital Roots?", whyTitle: "We build systems people actually enjoy using.", whyLead: "No one-size templates, no inflated promises—just a clear way of working from day one.",
      principles: [["Start from reality", "We sit with your teams and map the real workflow before any configuration or code."], ["Scope without surprises", "We separate standard ERPNext from configuration and custom development—clearly."], ["Arabic-first", "Content, training and support in Arabic and English, in your team's language."], ["Real adoption", "Role-based training with scenarios from your own work, until the system becomes a habit."]],
      statLabels: ["ERPNext modules explained", "Connected services", "Languages, end to end"],
      homeCta: "Book a demo", modulesCta: "Explore modules", servicesCta: "How we can help",
      homeKicker: "Digital Roots Solutions", homeProof: "Connected operations. Clearer decisions. More capable teams.",
      journeysEyebrow: "Grounded in real operations", journeysTitle: "Start with the workflow you want to improve.", journeysLead: "Explore practical paths from a day-to-day challenge to the related ERPNext modules, then review each module's scope before deciding.", journeysScope: "Illustrative workflows; availability depends on the release, installed apps and configuration.", journeyModules: "Related modules",
      sectionModules: "From finance to the shop floor", sectionServices: "From discovery to ongoing support",
      sectionModulesLead: "Start with the operational challenge, then explore the module that supports the workflow.",
      sectionServicesLead: "Practical implementation services, from discovery to day-to-day adoption.",
      readMore: "Explore module", serviceMore: "Explore service", related: "Related links",
      breadcrumbHome: "Home", breadcrumbModules: "ERPNext modules", breadcrumbServices: "Services",
      whatItDoes: "What the module does", problemTitle: "The operational problem", featureTitle: "How the features work",
      workflowTitle: "A real operating workflow", exampleTitle: "Business example", industryTitle: "Relevant industries",
      connectTitle: "Works with", kpiTitle: "What teams can review", scopeTitle: "Scope: core, configuration or custom?",
      teamBenefitsTitle: "Benefits for the people using it", management: "For management", operations: "For operations",
      faqTitle: "Frequently asked questions", screenshotTitle: "ERPNext interface screenshot",
      screenshotNote: "Screenshot from a live ERPNext system, not a marketing mock-up.",
      demoTitle: "Start with the workflow you need to improve.", demoLead: "Tell us about the challenge. We can discuss fit and next steps without assumptions.",
      demoButton: "Book a demo", close: "Close", themeDark: "Dark theme", themeLight: "Light theme",
      language: "العربية", menuOpen: "Open menu", menuClose: "Close menu",
      footerLead: "Digital roots for connected business operations.", footerContact: "Get in touch",
      fieldRequired: "This field is required.", invalidEmail: "Enter a valid email address.",
      selectOne: "Choose at least one option.", consentRequired: "Consent is required to continue.",
      sendRequest: "Book my demo", sending: "Sending your request…", successTitle: "Your request is confirmed.",
      successBody: "We received your submission.", errorTitle: "Your request was not sent.",
      errorBody: "We could not connect just now. Your answers are still here—try again or contact us on WhatsApp.",
      privacy: "Privacy policy", officialDisclaimer: "Features vary by ERPNext/Frappe HR release, installed apps, country and configuration. We verify requirements before finalising a design.",
      noPage: "Page not found", backHome: "Return home", demoPageTitle: "Book a demo",
      demoPageIntro: "Just leave your name and number and we will get in touch to arrange a free ERPNext demo around the way you work.",
      serviceWorkflow: "How we deliver", servicesIntro: "Ten connected services to support implementation and operations—with a clear distinction between standard features and custom work.",
      modulesIntro: "Fourteen dedicated pages explain the module, workflows and practical use. Availability depends on release, app and configuration.",
      privacyTitle: "Privacy and data handling", privacyIntro: "We collect the details you send through our forms so we can understand your needs and respond.",
      pwa: "Progressive web app", native: "Core functionality", config: "Supported configuration", custom: "Custom development",
      privacyPara: "Your form data is sent only after you consent and is kept in a private record that only our response team can access. Do not include confidential data. If you reach us from an ad or another site, we save the source of your visit on your device, such as the campaign name or referring site and the first page you visited, and do not use it after 30 days. We record it with your details only if you submit a form. We use the Meta Pixel to measure and improve our Facebook and Instagram ads, and may use it to show ads to people who visited this site. It records page visits, WhatsApp or call clicks and form submissions, and Meta also receives technical data such as your IP address, browser type, page address and cookie identifiers. We do not send your name, number or request details through it. We use Google Analytics to understand how the site is used: it records the pages you visit, where your visit came from and how you interact with the page, such as scrolling, clicks on external links, WhatsApp or call links, and successful form submissions. It uses cookies and technical data such as device and browser type and approximate location. We do not send it your name, number or request details.",
      privacyRetention: "We keep your request only to contact you about it, and you can ask us to delete it at any time by phone or WhatsApp.",
      privacyContact: "For questions about a submission, use the supplied telephone or WhatsApp number."
    }
  }[lang];

  const hues = ["#34d399", "#ffb547", "#a78bfa", "#5cc8ff", "#ff7a59", "#6ee7b7"];
  // Rooty (روتي): the brand mascot. Transparent cut-outs live in /assets/rooty.
  const rootySizes = {
    wave: [900, 843], wave2: [900, 839], run: [900, 616], cubes: [900, 854], welcome: [900, 701], throw: [900, 780],
    laptop: [900, 788], shield: [900, 768], wrench: [900, 801], meditate: [900, 798], peek: [688, 900], think: [877, 900]
  };
  const rootySrc = (pose) => `/assets/rooty/rooty-${pose}.webp`;
  function rooty(pose, className = "", eager = false) {
    const [w, h] = rootySizes[pose];
    // Half-size copies cover most screens; the full image is kept for large, sharp displays.
    const half = rootySrc(pose).replace(".webp", "-half.webp");
    return `<img class="rooty ${className}" src="${half}" srcset="${half} ${Math.round(w / 2)}w, ${rootySrc(pose)} ${w}w" sizes="(max-width: 700px) 50vw, 360px" width="${w}" height="${h}" alt="" aria-hidden="true" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
  }
  const rootyLines = rtl ? [
    ["wave", "أهلًا! أنا روتي 👋 جذر شركتك الرقمي."],
    ["think", "عندي فكرة… نبدأ من سير عملك الحقيقي 💡"],
    ["cubes", "أحب البيانات المرتبة في مكانها الصحيح 📦"],
    ["laptop", "أربط المبيعات بالمخزون بالمالية… بهدوء ⌨️"],
    ["meditate", "نطاق واضح = راحة بال. خذ نفسًا 🧘"],
    ["throw", "تم الإطلاق! احتفال صغير 🎉"],
    ["run", "يلا بنا؟ احجز ديمو 🚀"]
  ] : [
    ["wave", "Hi! I'm Rooty 👋 your company's digital root."],
    ["think", "I have an idea… let's start from your real workflow 💡"],
    ["cubes", "I love data that sits exactly where it belongs 📦"],
    ["laptop", "Linking sales, stock and finance… calmly ⌨️"],
    ["meditate", "Clear scope = peace of mind. Breathe 🧘"],
    ["throw", "Go-live! Time for a tiny celebration 🎉"],
    ["run", "Shall we? Book a demo 🚀"]
  ];
  const servicePoses = {
    implementation: "welcome", customization: "wrench", migration: "cubes", integration: "laptop", deployment: "shield",
    training: "think", support: "wave2", "online-store": "run", "mobile-apps": "wave", "pwa-apps": "throw"
  };
  function mascotScene(pose, artTitle = "") {
    return `<div class="mascot-scene"><div class="mascot-halo" aria-hidden="true"></div><div class="sparkles" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${rooty(pose, "mascot-hero-img", true)}${artTitle ? `<div class="orb-chip c1" aria-hidden="true"><i></i><span>${esc(artTitle)}</span></div>` : ""}</div>`;
  }
  // Tiny synthesized sound kit (no audio files). Only plays after a user gesture.
  const sound = {
    ctx: null,
    on: (() => { try { return localStorage.getItem("drs-sound") !== "off"; } catch { return true; } })(),
    notes: [523.25, 587.33, 659.25, 783.99, 880, 1046.5],
    tone(freq, start, length, volume, type = "sine", slide = 1.5) {
      const ctx = this.ctx, t = ctx.currentTime + start;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * slide, t + length * 0.7);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(volume, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t); osc.stop(t + length + 0.03);
    },
    play(kind) {
      if (!this.on) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === "suspended") this.ctx.resume();
        const pick = () => this.notes[Math.floor(Math.random() * 4)];
        if (kind === "click") { const f = pick(); this.tone(f, 0, 0.16, 0.06); this.tone(f * 2, 0.01, 0.09, 0.015, "triangle"); }
        if (kind === "hello") [0, 2, 4].forEach((n, i) => this.tone(this.notes[n], i * 0.08, 0.22, 0.07, "sine", 1.06));
        if (kind === "party") [0, 1, 2, 3, 4, 5].forEach((n, i) => this.tone(this.notes[n], i * 0.07, 0.25, 0.06, i % 2 ? "triangle" : "sine", 1.02));
        if (kind === "toggle") this.tone(880, 0, 0.12, 0.05, "sine", 0.7);
      } catch { /* Audio is optional. */ }
    }
  };
  // A burst of leaves, light and binary digits from a point on screen.
  function burst(x, y, count = 12) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#34d399", "#6ef0b5", "#ffb547", "#a78bfa", "#5cc8ff", "#197b57"];
    for (let i = 0; i < count; i += 1) {
      const bit = document.createElement("span");
      const kind = i % 3;
      bit.className = `burst-bit burst-${["leaf", "dot", "digit"][kind]}`;
      if (kind === 2) bit.textContent = Math.random() < 0.5 ? "0" : "1";
      bit.style.setProperty("--c", colors[i % colors.length]);
      bit.style.left = `${x}px`; bit.style.top = `${y}px`;
      document.body.append(bit);
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const distance = 40 + Math.random() * 60;
      bit.animate([
        { transform: "translate(-50%, -50%) scale(.4) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance + 20}px)) scale(1) rotate(${Math.random() * 540 - 270}deg)`, opacity: 0 }
      ], { duration: 650 + Math.random() * 400, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => bit.remove();
    }
  }
  function ctaBand(eyebrow) {
    return `<div class="cta-wrap">${rooty("run", "rooty-runner")}<section class="cta-band"><div><p class="eyebrow">${esc(eyebrow)}</p><h2>${labels.demoTitle}</h2><p>${labels.demoLead}</p></div>${linkButton(labels.demoButton, localPath("request-demo"))}</section></div>`;
  }
  function routeHref(prefix, itemSlug) {
    return localPath(`${prefix}/${itemSlug}`);
  }
  function card(icon, title, text, href, action, index = 0) {
    return `<a class="content-card spot" data-tilt href="${esc(href)}" style="--hue:${hues[index % hues.length]}"><span class="card-num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><span class="card-icon" aria-hidden="true">${iconSvg(icon)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p><span class="text-link">${esc(action)} <span aria-hidden="true">↗</span></span></a>`;
  }
  function languageSwitchHref() {
    if (route[0] === "blog" && route.length === 2) {
      const item = articles.find((entry) => entry.slug === slug);
      if (item && !inLang(item, rtl ? "en" : "ar")) return `/${rtl ? "en" : "ar"}/blog/`;
    }
    return otherLanguagePath;
  }
  function header() {
    return `<header class="site-header"><div class="header-inner">
      <a class="brand" href="${localPath()}" aria-label="${esc(data.brand)} — ${labels.navHome}">
        <img src="/digital-roots-solutions-logo/svg/logo-horizontal.svg" alt="${esc(data.brand)}" class="brand-light" width="148" height="40">
        <img src="/digital-roots-solutions-logo/svg/logo-horizontal-dark-bg.svg" alt="" class="brand-dark" width="148" height="40">
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="${labels.menuOpen}"><span></span><span></span><span></span></button>
      <nav id="primary-nav" class="primary-nav" aria-label="${rtl ? "التنقل الرئيسي" : "Main navigation"}">
        <div class="nav-links">
          <a href="${localPath()}" ${!currentSuffix ? 'aria-current="page"' : ""}>${labels.navHome}</a>
          <a href="${localPath("services")}" ${route[0] === "services" ? 'aria-current="page"' : ""}>${labels.navServices}</a>
          <a href="${localPath("erpnext-modules")}" ${route[0] === "erpnext-modules" ? 'aria-current="page"' : ""}>${labels.navModules}</a>
          <a href="${localPath("rooty")}" ${route[0] === "rooty" ? 'aria-current="page"' : ""}>${labels.navRooty}</a>
          <a href="${localPath("about")}" ${route[0] === "about" ? 'aria-current="page"' : ""}>${labels.navAbout}</a>
          <a href="${localPath("request-demo")}" ${route[0] === "request-demo" ? 'aria-current="page"' : ""}>${labels.navContact}</a>
        </div>
        <a class="header-cta" href="${localPath("request-demo")}"><span class="cta-spark" aria-hidden="true"></span>${labels.navDemo}</a>
        <div class="nav-tools">
          <button class="sound-toggle" type="button" aria-pressed="${sound.on}" aria-label="${rtl ? "أصوات روتي" : "Rooty sounds"}" title="${rtl ? "تشغيل/إيقاف الأصوات" : "Sound on/off"}"><svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="snd-on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="snd-off" d="m16 9.5 5 5m0-5-5 5"/></svg></button>
          <a class="language-toggle" href="${esc(languageSwitchHref())}" lang="${rtl ? "en" : "ar"}" aria-label="${labels.language}">${labels.language}</a>
          <button class="theme-toggle" type="button" aria-label="${document.documentElement.dataset.theme === "dark" ? labels.themeLight : labels.themeDark}" title="${document.documentElement.dataset.theme === "dark" ? labels.themeLight : labels.themeDark}">
            <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="icon-sun" cx="12" cy="12" r="3.5"></circle><path class="icon-sun" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path><path class="icon-moon" d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"></path></svg>
          </button>
        </div>
      </nav>
      <span class="scroll-progress" aria-hidden="true"><i></i></span>
    </div></header>`;
  }
  const whatsappIcon = '<path d="M16 .8A15.1 15.1 0 0 0 3 23.6L1 31l7.6-2A15.1 15.1 0 1 0 16 .8Zm0 27.4a12.2 12.2 0 0 1-6.2-1.7l-.5-.3-4.5 1.2L6 23l-.3-.5A12.2 12.2 0 1 1 16 28.2Zm6.7-9.1c-.4-.2-2.3-1.1-2.7-1.2-.4-.2-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.9-2.1-1.2-2.8-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.2 1.3 3.7 1.5 4c.2.3 2.6 4 6.3 5.6.9.4 1.6.6 2.2.7.9.3 1.7.2 2.3.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8 0-.2-.3-.3-.7-.5Z"/>';
  function footer() {
    const icon = (path, box = "0 0 24 24") => `<svg viewBox="${box}" aria-hidden="true">${path}</svg>`;
    const phoneIcon = '<path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>';
    const facebookIcon = '<path d="M14 8V6.5c0-.8.2-1.2 1.4-1.2H17V2.2A21 21 0 0 0 14.6 2C12.2 2 10.6 3.5 10.6 6.1V8H8v3.4h2.6V22H14V11.4h2.7L17 8z"/>';
    const calendarIcon = '<path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 12h3v3H8z"/>';
    const column = (title, items) => `<div class="footer-col"><h2>${esc(title)}</h2><ul>${items.map(([href, text]) => `<li><a href="${href}">${esc(text)}</a></li>`).join("")}</ul></div>`;
    const latest = langArticles.slice(0, 3);
    return `<footer class="site-footer">
      <div class="footer-contact">
        <a class="footer-card" href="${phoneHref}"><span class="footer-card-icon">${icon(phoneIcon)}</span><span><small>${rtl ? "اتصل بينا" : "Call us"}</small><b dir="ltr">0100 193 5187</b></span></a>
        <a class="footer-card" href="${whatsappHref}" target="_blank" rel="noopener noreferrer"><span class="footer-card-icon is-wa">${icon(whatsappIcon, "0 0 32 32")}</span><span><small>${rtl ? "واتساب" : "WhatsApp"}</small><b dir="ltr">0155 153 3177</b></span></a>
        <a class="footer-card is-demo" href="${localPath("request-demo")}"><span class="footer-card-icon">${icon(calendarIcon)}</span><span><small>${rtl ? "مجاني" : "Free"}</small><b>${labels.demoButton}</b></span></a>
      </div>
      <div class="footer-grid">
        <div class="footer-brand"><img src="/digital-roots-solutions-logo/svg/logo-horizontal-dark-bg.svg" alt="${esc(data.brand)}" width="190" height="51" loading="lazy"><p>${rtl ? "ننفّذ ERPNext ونطوّره للمصانع وشركات التوزيع والخدمات في مصر، وندرّب فريقك على استخدامه." : "We implement and tailor ERPNext for factories, distributors and service companies in Egypt, and train your team to use it."}</p>
          <div class="footer-social"><a href="${facebookHref}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">${icon(facebookIcon)}</a><a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${icon(whatsappIcon, "0 0 32 32")}</a><a href="${phoneHref}" aria-label="${rtl ? "اتصل بنا" : "Call us"}">${icon(phoneIcon)}</a></div></div>
        ${column(rtl ? "الحلول" : "Solutions", [[localPath("factory-erp"), rtl ? "ERP للمصانع" : "Factory ERP"], [localPath("trade-erp"), rtl ? "ERP للتوزيع والجملة" : "Distribution ERP"], [localPath("rooty"), labels.navRooty], [localPath("erpnext-modules"), rtl ? "كل الوحدات" : "All modules"]])}
        ${column(labels.navServices, data.services.slice(0, 5).map((item) => [routeHref("services", item.slug), choose(item.title)]).concat([[localPath("services"), rtl ? "كل الخدمات" : "All services"]]))}
        ${column(labels.navModules, data.modules.slice(0, 5).map((item) => [routeHref("erpnext-modules", item.slug), choose(item.title)]))}
        ${latest.length ? column(rtl ? "أحدث المقالات" : "Latest articles", latest.map((item) => [localPath(`blog/${item.slug}`), choose(item.title)]).concat([[localPath("blog"), rtl ? "كل المقالات" : "All articles"]])) : ""}
        ${column(rtl ? "الشركة" : "Company", [[localPath("about"), labels.navAbout], [localPath("request-demo"), labels.demoButton], [localPath("privacy"), labels.privacy]])}
      </div>
      <p class="footer-word" aria-hidden="true">Digital Roots</p>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(data.brand)}</span><span>${esc(labels.officialDisclaimer)}</span><a class="footer-top" href="#main-content">${rtl ? "لأعلى ↑" : "Back to top ↑"}</a></div></footer>
    <a class="whatsapp-float" href="${whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="${rtl ? "تواصل معنا عبر واتساب" : "Contact us on WhatsApp"}" title="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true">${whatsappIcon}</svg></a>`;
  }
  function breadcrumb(items) {
    return `<nav class="breadcrumbs" aria-label="${rtl ? "مسار التنقل" : "Breadcrumb"}"><ol>${items.map((item, i) => `<li>${item.href && i < items.length - 1 ? `<a href="${esc(item.href)}">${esc(item.label)}</a>` : `<span aria-current="page">${esc(item.label)}</span>`}</li>`).join("")}</ol></nav>`;
  }
  function heroIntro(eyebrow, title, intro, actions = "", artMark = "⚙", artTitle = "", artMetric = "") {
    return `<section class="page-hero"><div class="page-hero-copy"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="hero-lead">${esc(intro)}</p>${actions}</div>${String(artMark).indexOf("rooty:") === 0 ? mascotScene(artMark.slice(6), artTitle || title) : orbScene(artMark, artTitle || title, artMetric)}</section>`;
  }
  const iconPaths = {
    "◈": '<path d="M4 6h16v12H4zM4 10h16M8 15h3"/>',
    "◎": '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c.6-3.6 3.3-5.5 7-5.5s6.4 1.9 7 5.5"/>',
    "↗": '<path d="M4 19 10 13l3 3 7-8M15 8h5v5"/>',
    "⇩": '<path d="M4 7h3l2 9h9l2-6H8M10 20h.01M17 20h.01"/>',
    "▦": '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
    "⚙": '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    "⌑": '<path d="M4 5h6v6H4zM14 5h6v6h-6zM9 15h6v4H9zM7 11v2h10v-2M12 13v2"/>',
    "♧": '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.5-4.5 5.5-4.5s5 1.5 5.5 4.5M16 5.5a3 3 0 0 1 0 5.5M17.5 14.8c1.8.5 2.8 1.9 3 4.2"/>',
    "▣": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h4"/>',
    "▤": '<path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6"/>',
    "◉": '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6zM8.8 12l2.2 2.2 4.2-4.4"/>',
    "⌁": '<path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v5H4zM17 13h3v5h-3zM17 18c0 1.5-1.5 2.5-4 2.5"/>',
    "⌘": '<path d="M3 4h2.5L8 15h10l2-8H6.5M10 20h.01M17 20h.01"/>',
    "⟳": '<path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5L20 15M20 20v-5h-5"/>',
    "01": '<path d="M5 4v16M5 5h11l-2 3.5 2 3.5H5"/>',
    "02": '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    "03": '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3 3 7 3s7-1.3 7-3v-6"/>',
    "04": '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.3 11 7.4-3.8M8.3 13l7.4 3.8"/>',
    "05": '<path d="M5 15a4 4 0 0 1 .5-7.9A6 6 0 0 1 17 8a3.5 3.5 0 0 1 .5 7zM12 11v8m0-8-3 3m3-3 3 3"/>',
    "06": '<path d="m3 9 9-5 9 5-9 5zM7 11.5V16c1.2 1.2 3 2 5 2s3.8-.8 5-2v-4.5M21 9v6"/>',
    "07": '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5L16 12l-3-1-1-3z"/>',
    "08": '<path d="M5 8h14l-1.2 12H6.2zM9 8V6.5a3 3 0 0 1 6 0V8M9.5 12.5a2.5 2.5 0 0 0 5 0"/>',
    "09": '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2M10 5.5h4"/>',
    "10": '<rect x="2.5" y="4" width="13" height="10" rx="2"/><rect x="15" y="8" width="6.5" height="12" rx="1.5"/><path d="M6 18h6M9 14v4M18.2 17h.01"/>',
    seed: '<path d="M12 21v-8M12 13c0-4 3-7 8-7 0 5-3 7-8 7ZM12 15c0-3-2.5-5.5-7-5.5 0 4 2.5 5.5 7 5.5Z"/>',
    scope: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    lang: '<path d="M4 5h8M8 3v2M5.5 5c.8 3 3 5.5 6 7M10.5 5c-.8 3.5-3.2 6.5-6.5 8M13 21l4-10 4 10M14.3 18h5.4"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>'
  };
  function iconSvg(glyph) {
    return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[glyph] || iconPaths["⚙"]}</svg>`;
  }
  // Inline brand mark: rising bars above, roots below — animated in CSS.
  const brandMark = '<svg viewBox="5 4 90 104" aria-hidden="true"><rect class="core-bar" x="21" y="32" width="14" height="18" rx="7" fill="#eafff4"/><rect class="core-bar" x="43" y="20" width="14" height="30" rx="7" fill="#eafff4"/><rect class="core-bar" x="65" y="8" width="14" height="42" rx="7" fill="#eafff4"/><path class="core-root" d="M12 56H88M28 56V74M50 56V86M72 56V98" pathLength="60" fill="none" stroke="#b4ffd9" stroke-width="5.5" stroke-linecap="round"/><circle cx="28" cy="74" r="6" fill="#ffcf7a"/><circle cx="50" cy="86" r="6" fill="#ffcf7a"/><circle cx="72" cy="98" r="6" fill="#ffcf7a"/></svg>';
  function worldScene() {
    const inner = ["◈", "▦", "↗", "♧"];
    const outer = ["⇩", "⚙", "⌑", "▣", "◉", "⟳"];
    const ring = (icons, cls, radius, small = false) => `<div class="orbit ${cls}" aria-hidden="true">${icons.map((icon, i) => `<div class="planet${small ? " planet-sm" : ""}" style="--a:${(360 / icons.length) * i}deg;--r:${radius};--pc:${hues[i % hues.length]}"><span>${iconSvg(icon)}</span></div>`).join("")}</div>`;
    const code = [["module", "Sales Order"], ["flow", "approve → deliver → invoice"], ["stock", "reserve · pick · ship"], ["ledger", "post → reconcile"]];
    return `<div class="world" role="img" aria-label="${rtl ? "رسم توضيحي: وحدات ERPNext تدور حول جذر واحد" : "Illustration: ERPNext modules orbiting a single root"}">
      ${ring(inner, "orbit-1", "30cqi")}
      ${ring(outer, "orbit-2", "43cqi", true)}
      <div class="orbit orbit-3" aria-hidden="true"></div>
      <div class="world-core">${brandMark}</div>
      <div class="world-card world-code" aria-hidden="true"><div class="bar" style="--i:0"><i></i><i></i><i></i><b>● LIVE</b></div>${code.map((line, i) => `<div style="--i:${i + 1}"><span class="k">${line[0]}</span><span class="p">: </span><span class="s">"${line[1]}"</span></div>`).join("")}</div>
      <button class="rooty-hero" type="button" aria-label="${rtl ? "روتي، تميمة Digital Roots — اضغط لتغيير جملته" : "Rooty, the Digital Roots mascot — click for another line"}"><span class="rooty-bubble" aria-live="polite">${esc(rootyLines[0][1])}</span>${rooty("wave", "rooty-hero-img", true)}<span class="rooty-shadow" aria-hidden="true"></span></button>
      <figure class="world-card world-shot"><img src="/assets/screens/erpnext-home-dark-640.webp" alt="${rtl ? "الشاشة الرئيسية في ERPNext: أقسام الشركة كلها في مكان واحد" : "ERPNext home screen: every department in one place"}" fetchpriority="high"><figcaption><i></i>${rtl ? "أقسام شركتك كلها في شاشة واحدة" : "Every department on one screen"}</figcaption></figure>
    </div>`;
  }
  function orbScene(mark, artTitle = "", artMetric = "") {
    return `<div class="orb-scene" role="img" aria-label="${esc(`${rtl ? "رسم توضيحي" : "Illustration"} · ${artTitle}`)}">
      <div class="orb-ring" aria-hidden="true"></div><div class="orb-ring r2" aria-hidden="true"></div>
      <div class="orb" aria-hidden="true">${iconSvg(iconPaths[mark] ? mark : "⚙")}</div>
      <div class="sparkles" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="orb-chip c1" aria-hidden="true"><i></i><span>${esc(artTitle)}</span></div>
      ${artMetric ? `<div class="orb-chip c2" aria-hidden="true"><i></i><span>${esc(artMetric)}</span></div>` : ""}
    </div>`;
  }
  function linkButton(text, href, secondary = false) {
    return `<a class="button ${secondary ? "button-secondary" : "button-primary"}" data-magnetic href="${esc(href)}"><span>${esc(text)}</span><span class="arrow" aria-hidden="true">→</span></a>`;
  }
  function sectionIntro(kicker, heading, text = "", center = false) {
    return `<div class="section-heading${center ? " center" : ""}"><p class="eyebrow">${esc(kicker)}</p><h2>${esc(heading)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
  }
  function workflow(flow) {
    return `<ol class="workflow">${flow.map((step, index) => `<li><span class="workflow-number">${String(index + 1).padStart(2, "0")}</span><span>${esc(step)}</span></li>`).join("")}</ol>`;
  }
  function moduleCard(item, index) {
    return card(item.icon, choose(item.title), choose(item.intro), routeHref("erpnext-modules", item.slug), labels.readMore, index);
  }
  function serviceCard(item, index) {
    return card(item.icon, choose(item.title), choose(item.intro), routeHref("services", item.slug), labels.serviceMore, index);
  }
  function journeyCard(item, index) {
    const steps = choose(item.flow);
    const relatedModules = item.modules.map((moduleSlug) => {
      const related = data.modules.find((entry) => entry.slug === moduleSlug);
      return related ? `<a href="${routeHref("erpnext-modules", related.slug)}">${esc(choose(related.title))} <span aria-hidden="true">↗</span></a>` : "";
    }).filter(Boolean).join("");
    return `<article class="journey-card spot" data-tilt><div class="journey-card-head"><span class="journey-index">${String(index + 1).padStart(2, "0")}</span><span class="journey-signal" aria-hidden="true"></span></div><h3>${esc(choose(item.title))}</h3><p class="journey-intro">${esc(choose(item.intro))}</p><ol class="journey-flow">${steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol><div class="journey-modules"><span>${labels.journeyModules}</span><div>${relatedModules}</div></div></article>`;
  }
  function marquee() {
    const items = data.modules.map((item) => `<a href="${routeHref("erpnext-modules", item.slug)}">${iconSvg(item.icon)}${esc(choose(item.title))}</a>`).join("");
    return `<div class="marquee" aria-label="${labels.modulesTitle}"><div class="marquee-track">${items}<span aria-hidden="true" style="display:contents">${items.replace(/<a /g, '<a tabindex="-1" ')}</span></div></div>`;
  }
  function homePage() {
    const principleIcons = ["seed", "scope", "lang", "heart"];
    const pillColors = ["#34d399", "#ffb547", "#a78bfa"];
    const stats = [data.modules.length, data.services.length, 2];
    return `<main id="main-content">
      <section class="home-hero">
        <div class="aurora" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <canvas class="roots-canvas" aria-hidden="true"></canvas>
        <div class="home-hero-inner">
          <div class="home-copy">
            <p class="eyebrow">${labels.homeKicker}</p>
            <h1 aria-label="${esc(labels.heroLines.join(" "))}">${labels.heroLines.map((line, i) => `<span class="line" aria-hidden="true"><span${i === labels.heroShimmer ? ' class="shimmer"' : ""}>${esc(line)}</span></span>`).join("")}</h1>
            <p class="home-lead">${labels.heroLeadLive}</p>
            <div class="hero-actions">${linkButton(labels.homeCta, localPath("request-demo"))}${linkButton(labels.modulesCta, localPath("erpnext-modules"), true)}</div>
            <ul class="hero-pills">${labels.heroPills.map((pill, i) => `<li><i style="--c:${pillColors[i]}"></i>${esc(pill)}</li>`).join("")}</ul>
          </div>
          ${worldScene()}
        </div>
        <a class="scroll-cue" href="#journeys"><span aria-hidden="true"></span>${labels.scrollCue}</a>
      </section>
      ${marquee()}
      <section class="section journey-section" id="journeys">${rooty("think", "rooty-deco rooty-think")}${sectionIntro(labels.journeysEyebrow, labels.journeysTitle, labels.journeysLead)}<div class="journey-grid">${data.homeJourneys.map(journeyCard).join("")}</div><p class="journey-scope">${esc(labels.journeysScope)}</p></section>
      ${callbackSection()}
      ${rootyTeaser()}
      <section class="section section-modules">${rooty("cubes", "rooty-deco rooty-cubes")}${sectionIntro(labels.bentoEyebrow, labels.bentoTitle, labels.bentoLead)}<div class="bento">${data.modules.map(moduleCard).join("")}</div></section>
      <section class="section principles">${rooty("meditate", "rooty-deco rooty-meditate")}${sectionIntro(labels.whyEyebrow, labels.whyTitle, labels.whyLead, true)}<div class="principle-grid">${labels.principles.map((p, i) => `<article class="principle spot" data-tilt><span class="principle-blob" style="--pc:${hues[i]}">${iconSvg(principleIcons[i])}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join("")}</div>
        <div class="stats-row">${stats.map((n, i) => `<div class="stat"><b data-count="${n}">${n}</b><span>${esc(labels.statLabels[i])}</span></div>`).join("")}</div></section>
      <section class="section service-section"><div class="service-section-head">${sectionIntro(labels.homeEyebrow, labels.sectionServices, labels.sectionServicesLead)}<div class="service-aside">${rooty("wrench", "rooty-wrench")}<p>${rtl ? "عملياتك مترابطة حين يفهمها الأشخاص الذين ينفذونها." : "Operations connect when the people who run them shape the system."}</p></div></div>
        <ol class="service-rail">${data.services.map((item, i) => `<li><a href="${routeHref("services", item.slug)}"><span class="rail-num">${String(i + 1).padStart(2, "0")}</span><span class="rail-title">${esc(choose(item.title))}</span><span class="rail-text">${esc(choose(item.intro))}</span><span class="rail-arrow" aria-hidden="true">${iconSvg("arrow")}</span></a></li>`).join("")}</ol></section>
      <section class="proof-section">${rooty("laptop", "rooty-deco rooty-laptop")}<div class="proof-copy">${sectionIntro(rtl ? "طريقة عملنا" : "Our approach", rtl ? "ابدأ من الواقع. ابنِ ما تحتاجه." : "Start with reality. Build what you need.", rtl ? "نراجع التدفقات والأدوار والبيانات، ثم نحدد ما يغطيه ERPNext وما يحتاج إعدادًا أو تطويرًا." : "We review workflows, roles and data, then distinguish ERPNext capabilities from configuration and custom development.")}${linkButton(labels.homeCta, localPath("request-demo"))}</div><div class="proof-steps"><svg class="process-path" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pg"><stop offset="0" stop-color="#34d399"/><stop offset=".6" stop-color="#ffb547"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs><path d="M2 5 C 20 -2, 30 12, 50 5 S 80 -2, 98 5" pathLength="1"/></svg>${workflow(rtl ? ["اكتشاف العملية", "تصميم النطاق", "إعداد واختبار", "تدريب وإطلاق"] : ["Discover the process", "Agree the scope", "Configure & test", "Train & launch"])}</div></section>
      <section class="section screenshot-section">${rooty("peek", "rooty-peek")}${sectionIntro(rtl ? "من داخل النظام" : "Inside the system", rtl ? "واجهة حقيقية، لا لقطة مولّدة." : "A real interface, not generated art.", rtl ? "شاشات فعلية من ERPNext بالعربية، كما يراها فريقك كل يوم." : "Actual ERPNext screens in Arabic, as your team sees them every day.")}<div class="screenshot-gallery"><figure data-tilt><img loading="lazy" src="/assets/screens/erpnext-home-light.webp" alt="${rtl ? "الشاشة الرئيسية في ERPNext بأقسام المبيعات والمشتريات والمخازن والتصنيع والمحاسبة" : "ERPNext home screen with selling, buying, stock, manufacturing and accounting"}"><figcaption><span class="live-dot"></span>${rtl ? "الشاشة الرئيسية · المبيعات والمخازن والتصنيع والمحاسبة في مكان واحد" : "Home screen · selling, stock, manufacturing and accounting in one place"}</figcaption></figure><figure data-tilt><img loading="lazy" src="/assets/screens/erpnext-hr-workspace.webp" alt="${rtl ? "قسم الموارد البشرية في ERPNext: الرواتب والإجازات والحضور والمصروفات" : "ERPNext HR workspace: payroll, leave, attendance and expenses"}"><figcaption><span class="live-dot"></span>${rtl ? "الموارد البشرية · الرواتب والإجازات والحضور والمصروفات" : "HR · payroll, leave, attendance and expenses"}</figcaption></figure></div></section>
      ${ctaBand(labels.homeKicker)}
    </main>`;
  }
  function modulesIndex() {
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.breadcrumbModules }])}${heroIntro(labels.modulesTitle, labels.modulesTitle, labels.modulesIntro, linkButton(labels.demoButton, localPath("request-demo")), "▦", labels.modulesTitle, rtl ? `${data.modules.length} وحدة` : `${data.modules.length} modules`)}<section class="section">${sectionIntro(labels.modulesTitle, rtl ? "اختر مجال العمل" : "Explore by area") }<div class="card-grid module-grid">${data.modules.map(moduleCard).join("")}</div></section><aside class="disclaimer">${esc(labels.officialDisclaimer)}</aside></main>`;
  }
  function servicesIndex() {
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.breadcrumbServices }])}${heroIntro(labels.servicesTitle, labels.servicesTitle, labels.servicesIntro, linkButton(labels.demoButton, localPath("request-demo")), "rooty:welcome", labels.servicesTitle, rtl ? `${data.services.length} خدمات` : `${data.services.length} services`)}<section class="section"><div class="card-grid service-grid">${data.services.map(serviceCard).join("")}</div></section></main>`;
  }
  function screenshotFor(item) {
    if (item.slug === "hrms") return "/assets/screens/erpnext-hr-workspace.webp";
    if (item.slug === "projects") return "/assets/screens/erpnext-projects-dashboard.webp";
    if (["selling", "pos", "stock"].includes(item.slug)) return "/System/WhatsApp%20Image%202026-10-13%20at%2012.44.17%20AM.jpeg";
    return null;
  }
  // Mobile screenshots of the employee HR app.
  const hrScreens = [
    ["12.44.32 AM", ["Home", "الرئيسية"], ["Clock in/out, today's working time and quick actions.", "تسجيل الحضور والانصراف وساعات اليوم والإجراءات السريعة."]],
    ["12.44.31 AM", ["Attendance", "الحضور"], ["A monthly calendar with present, late, leave and absent days.", "تقويم شهري يوضح أيام الحضور والتأخير والإجازة والغياب."]],
    ["12.44.31 AM(2)", ["Month at a glance", "شهرك في لمحة"], ["Attendance rate, average check-in, leave balance and weekly hours.", "نسبة الحضور ومتوسط الوصول ورصيد الإجازات وساعات الأسبوع."]],
    ["12.44.31 AM(1)", ["New request", "طلب جديد"], ["Leave, permission, overtime, expenses, advance, shift and attendance requests.", "إجازة، إذن، عمل إضافي، مصروفات، سلفة، وردية وتعديل حضور."]],
    ["12.44.31 AM(3)", ["Profile", "الملف الشخصي"], ["Employee, company, contact and salary details with language settings.", "بيانات الموظف والشركة والاتصال والراتب مع اختيار اللغة."]]
  ];
  function hrPhoneGallery() {
    return `<section class="content-section hr-phones">${sectionIntro(rtl ? "تطبيق الموظف" : "Employee app", rtl ? "الموارد البشرية في جيب كل موظف" : "HR in every employee's pocket", rtl ? "الموظف يسجّل حضوره ويقدّم طلباته من هاتفه، والمدير يراجعها ويعتمدها. اضغط على أي شاشة لتكبيرها." : "Employees clock in and submit requests from their phones; managers review and approve them. Tap any screen to enlarge it.", true)}
      <div class="phone-rail">${hrScreens.map(([file, title, text], i) => {
        const src = `/System/${encodeURIComponent(`WhatsApp Image 2026-10-13 at ${file}.jpeg`)}`;
        return `<figure class="phone" style="--y:${Math.abs(i - 2) * 26}px;--r:${(i - 2) * 2.5}deg"><button class="phone-frame" type="button" data-lightbox="${src}" data-caption="${esc(choose(title))} — ${esc(choose(text))}" aria-label="${esc(rtl ? `تكبير شاشة ${choose(title)}` : `Enlarge the ${choose(title)} screen`)}"><img src="${src}" loading="lazy" width="584" height="1280" alt="${esc(`${choose(title)}: ${choose(text)}`)}"></button><figcaption><b>${esc(choose(title))}</b><span>${esc(choose(text))}</span></figcaption></figure>`;
      }).join("")}</div>
      <p class="phones-note">${rtl ? "لقطات حقيقية من تطبيق الموظف؛ تُضبط أنواع الطلبات والاعتمادات حسب سياسة شركتك." : "Real screenshots from the employee app; request types and approvals are set to your company policy."}</p>
    </section>`;
  }
  function renderModule(item) {
    const title = choose(item.title);
    const teamBenefits = choose(data.moduleBenefits[item.slug]);
    const crumb = [{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.breadcrumbModules, href: localPath("erpnext-modules") }, { label: title }];
    const features = item.features.map((f, i) => {
      const pair = f[rtl ? 1 : 0];
      return `<article class="feature-card"><span class="feature-index">${String(i + 1).padStart(2, "0")}</span><h3>${esc(pair[0])}</h3><p>${esc(pair[1])}</p><span class="feature-dash"></span></article>`;
    }).join("");
    const faq = item.faq.map((group) => {
      const pair = group[rtl ? 1 : 0];
      return `<details class="faq-item"><summary>${esc(pair[0])}</summary><p>${esc(pair[1])}</p></details>`;
    }).join("");
    const image = screenshotFor(item);
    return `<main id="main-content">${breadcrumb(crumb)}${heroIntro(title, title, choose(item.intro), `<div class="hero-actions">${linkButton(labels.demoButton, localPath("request-demo"))}</div>`, item.icon, title, choose(item.metrics)[0])}
      <div class="content-wrap">
        <section class="content-section intro-block">${sectionIntro(labels.whatItDoes, title, choose(item.intro))}<div class="problem-panel"><span class="panel-label">${labels.problemTitle}</span><p>${esc(choose(item.problem))}</p></div></section>
        <section class="content-section">${sectionIntro(labels.featureTitle, rtl ? "من مهمة واضحة إلى نتيجة يمكن مراجعتها" : "A clear job, a reviewable outcome")}<div class="feature-grid">${features}</div></section>
        ${["selling", "stock", "pos"].includes(item.slug) ? `<p class="fx-crosslink">${rtl ? "شركة توزيع أو جملة أو محل؟ " : "Distributor, wholesaler or shop? "}<a href="${localPath("trade-erp")}">${rtl ? "شوف إزاي النظام بيساعدك في الديون والمخزون والفروع ←" : "See how the system helps with debt, stock and branches →"}</a></p>` : ""}
        ${item.slug === "manufacturing" ? `<p class="fx-crosslink">${rtl ? "صاحب مصنع؟ " : "Run a factory? "}<a href="${localPath("factory-erp")}">${rtl ? "شوف إزاي النظام بيساعدك في التكلفة والجرد والهالك ←" : "See how the system helps with cost, stock and scrap →"}</a></p>` : ""}
        <section class="content-section workflow-section">${sectionIntro(labels.workflowTitle, rtl ? "من خطوة إلى الخطوة التالية" : "From one step to the next")} ${workflow(choose(item.flow))}</section>
        <section class="content-section example-panel"><div><p class="eyebrow">${labels.exampleTitle}</p><h2>${rtl ? "مثال عملي" : "In practice"}</h2></div><p>${esc(choose(item.example))}</p></section>
        ${item.slug === "hrms" ? hrPhoneGallery() : ""}
        ${image ? `<section class="content-section supplied-image-section"><h2>${labels.screenshotTitle}</h2><figure><img src="${image}" loading="lazy" alt="${esc(title)} — ${labels.screenshotTitle}"><figcaption>${labels.screenshotNote}</figcaption></figure></section>` : ""}
        <section class="content-section split-content"><div>${sectionIntro(labels.industryTitle, rtl ? "سيناريوهات متنوعة" : "Different operating contexts")}<div class="tag-list">${choose(item.industries).map((x) => `<span>${esc(x)}</span>`).join("")}</div></div><div>${sectionIntro(labels.connectTitle, rtl ? "سياق الأعمال المتصل" : "Connected business context")}<div class="tag-list related-tags">${choose(item.connections).map((name) => {
          const linked = data.modules.find((candidate) => choose(candidate.title) === name || candidate.title.includes(name));
          return linked ? `<a href="${routeHref("erpnext-modules", linked.slug)}">${esc(name)} ↗</a>` : `<span>${esc(name)}</span>`;
        }).join("")}</div></div></section>
        <section class="content-section kpi-section">${sectionIntro(labels.kpiTitle, rtl ? "مؤشرات للنقاش مع فريقك" : "Useful management questions")}<ul class="kpi-list">${choose(item.metrics).map((metric) => `<li><span>↗</span>${esc(metric)}</li>`).join("")}</ul></section>
        <section class="content-section benefits-section">${sectionIntro(labels.teamBenefitsTitle, rtl ? "رؤية إدارية وتنفيذ أسهل يومًا بيوم" : "Management visibility, smoother daily work")}<div class="benefit-grid"><article><span>${labels.management}</span><p>${esc(teamBenefits[0])}</p></article><article><span>${labels.operations}</span><p>${esc(teamBenefits[1])}</p></article></div></section>
        <section class="content-section scope-section"><div class="scope-labels"><span>${labels.native}</span><span>${labels.config}</span><span>${labels.custom}</span></div><p>${esc(choose(item.delivery))}</p>${item.slug === "hrms" ? `<div class="hr-request-note"><h3>${rtl ? "طلبات الموظفين وPWA" : "Employee requests & PWA"}</h3><p>${rtl ? "طلبات الإجازة والمصروفات من أنواع الطلبات الموثقة؛ يضبط التسلسل والإشعارات وفق إعداد النظام. لا نفترض دعم كل طلب إذن أو عمل إضافي. ولتطبيق الموظف، نميّز تطبيق Frappe HR للهواتف وبوابة الموظف عن PWA مخصص. نتحقق من الصلاحيات والجلسات وحماية بيانات الموظف؛ ولا نعد بالتثبيت أو العمل دون اتصال ما لم يُنفذ ويُختبر." : "Leave and expense claims are documented request types; approval order and notifications depend on configuration. We do not assume every permission or overtime request exists. We distinguish the Frappe HR mobile app and employee access from a custom PWA. Role access, sessions and employee-data protection must be verified; installation and offline support are not claimed unless implemented and tested."}</p></div>` : ""}</section>
        ${item.slug === "hrms" ? `<section class="content-section implementation-section">${sectionIntro(rtl ? "اعتبارات التنفيذ" : "Implementation considerations", rtl ? "حوكمة بيانات الموظفين والعمليات" : "Employee data and process readiness")}<ul class="implementation-list">${(rtl ? ["ترحيل ملفات الموظفين والأرصدة الافتتاحية مع مطابقة وموافقة المالكين.", "اعتماد سياسات الإجازات والورديات وتسلسل المراجعة والتنبيهات قبل الإعداد.", "مراجعة هيكل الأجور والبدلات والاستقطاعات والضرائب المحلية مع المالية ومختص البلد.", "تقييد الوصول للرواتب والبيانات الشخصية بحسب الدور، والتحقق من سجل الطلبات.", "تدريب الموظف والمدير وHR على الإرسال والاعتماد والحضور قبل الإطلاق المرحلي.", "تقييم الحاجة إلى أنواع طلبات إضافية أو PWA؛ وتوثيق API والمصادقة والجلسات والحماية قبل أي تطوير."] : ["Migrate employee records and opening balances with reconciliation and data-owner approval.", "Agree leave policies, shifts, approval sequence and notifications before configuration.", "Review salary structures, earnings, deductions and local tax treatment with finance and a country specialist.", "Restrict salary and personal-data access by role and verify the request history available.", "Train employees, managers and HR on submissions, approvals and attendance before a phased rollout.", "Assess extra request types or a PWA separately; document API access, authentication, sessions and safeguards before custom development."]).map((entry) => `<li>${esc(entry)}</li>`).join("")}</ul></section>` : ""}
        <section class="content-section faq-section">${sectionIntro(labels.faqTitle, rtl ? "إجابات قبل التنفيذ" : "Before implementation")}${faq}</section>
        <section class="related-section">${sectionIntro(labels.related, rtl ? "واصل استكشاف الحل" : "Continue exploring")}<div class="related-links"><a href="${localPath("services/implementation")}">${rtl ? "تنفيذ ERPNext" : "ERPNext implementation"} ↗</a><a href="${localPath("services/training")}">${rtl ? "تدريب الفرق" : "Team training"} ↗</a><a href="${localPath("request-demo")}">${labels.demoButton} ↗</a></div></section>
      </div>${ctaBand(title)}
    </main>`;
  }
  function renderService(item) {
    const title = choose(item.title);
    const stages = rtl ? item.stagesAr : item.stages;
    const steps = stages.map((s) => s[0]);
    const linkedModules = item.modules.map((name) => {
      const found = data.modules.find((m) => m.title.some((v) => v.toLowerCase() === name.toLowerCase()) || m.slug === name.toLowerCase());
      return found ? `<a href="${routeHref("erpnext-modules", found.slug)}">${esc(choose(found.title))} ↗</a>` : `<span>${esc(rtl ? ({ Framework: "إطار Frappe", Integrations: "التكاملات" })[name] || name : name)}</span>`;
    }).join("");
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.breadcrumbServices, href: localPath("services") }, { label: title }])}${heroIntro(labels.breadcrumbServices, title, choose(item.intro), linkButton(labels.demoButton, localPath("request-demo")), servicePoses[item.slug] ? `rooty:${servicePoses[item.slug]}` : item.icon, title)}
      <div class="content-wrap"><section class="content-section service-detail"><div><p class="eyebrow">${rtl ? "ما الذي سننجزه؟" : "What this service delivers"}</p><h2>${rtl ? "نتيجة واضحة، ونطاق متفق عليه." : "A clear outcome and an agreed scope."}</h2></div><p>${esc(choose(item.detail))}</p></section>
      <section class="content-section">${sectionIntro(labels.serviceWorkflow, rtl ? "خطوات مترابطة" : "A sequence with checkpoints")} ${workflow(steps)}</section>
      <section class="content-section service-modules">${sectionIntro(labels.connectTitle, rtl ? "خدمات متصلة بوحدات العمل" : "Related modules")}<div class="related-links">${linkedModules}</div></section>
      </div>${ctaBand(title)}</main>`;
  }
  const formText = rtl ? {
    name: "اسمك", namePh: "مثال: أحمد محمد", phone: "رقم الهاتف أو واتساب", phonePh: "01xxxxxxxxx",
    contact: "كيف نتواصل معك؟", whatsappContact: "واتساب", callContact: "مكالمة", emailContact: "بريد إلكتروني",
    email: "بريدك الإلكتروني", emailPh: "name@company.com",
    interests: "ما الذي تريد تحسينه؟", optional: "اختياري",
    interestOptions: ["المبيعات", "المخزون", "المحاسبة", "المشتريات", "الموارد البشرية", "التصنيع", "غير متأكد بعد"],
    company: "اسم الشركة", companyPh: "اسم شركتك", message: "رسالة قصيرة", messagePh: "اكتب في سطر ما الذي تحتاجه…",
    more: "إضافة تفاصيل أخرى",
    consent: "أوافق على استخدام بياناتي للرد على طلبي وفق", invalidPhone: "أدخل رقمًا صحيحًا.",
    emailNeeded: "أضف بريدك حتى نتواصل معك عبره."
  } : {
    name: "Your name", namePh: "e.g. Sara Ahmed", phone: "Phone or WhatsApp", phonePh: "+20 1xx xxx xxxx",
    contact: "How should we reach you?", whatsappContact: "WhatsApp", callContact: "Phone call", emailContact: "Email",
    email: "Your email", emailPh: "name@company.com",
    interests: "What would you like to improve?", optional: "optional",
    interestOptions: ["Sales", "Stock", "Accounting", "Purchasing", "HR", "Manufacturing", "Not sure yet"],
    company: "Company name", companyPh: "Your company", message: "Short message", messagePh: "One line about what you need…",
    more: "Add more details",
    consent: "I agree to the use of my details to reply to my request under the", invalidPhone: "Enter a valid number.",
    emailNeeded: "Add your email so we can reply there."
  };
  function field(id, control, extraClass = "") {
    return `<div class="form-field${extraClass}">${control}<span class="field-error" id="${id}-error" aria-live="polite"></span></div>`;
  }
  function textInput(id, type, label, placeholder, required, autocomplete, inputmode = "") {
    return field(id, `<label for="${id}">${esc(label)}${required ? ' <span aria-hidden="true">*</span>' : ` <em>(${esc(formText.optional)})</em>`}</label><input id="${id}" name="${id}" type="${type}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ""}${required ? " required" : ""} aria-describedby="${id}-error">`);
  }
  function demoPage() {
    const contactOptions = [["WhatsApp", formText.whatsappContact, true], ["Phone call", formText.callContact], ["Email", formText.emailContact]];
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.demoPageTitle }])}
      <section class="demo-form-section simple-demo">
        <div class="form-aside">
          ${rooty("wave2", "rooty-form")}
          <p class="eyebrow">${rtl ? "أقل من دقيقة" : "Under a minute"}</p>
          <h1>${rtl ? "احجز ديمو مجاني" : "Book a free demo"}</h1>
          <p>${rtl ? "اترك اسمك ورقمك فقط، وسنتواصل معك لنفهم احتياجك ونرتب العرض في الوقت المناسب لك." : "Just leave your name and number—we'll get in touch to understand your needs and schedule a demo that suits you."}</p>
          <ol class="demo-steps">
            <li><b>1</b><span>${rtl ? "ترسل بياناتك" : "You send your details"}</span></li>
            <li><b>2</b><span>${rtl ? "نتواصل معك لفهم احتياجك" : "We reach out to understand your needs"}</span></li>
            <li><b>3</b><span>${rtl ? "عرض توضيحي على سير عملك" : "A demo built around your workflow"}</span></li>
          </ol>
          <p class="form-contact-link"><a href="${whatsappHref}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 32 32" aria-hidden="true" width="20" height="20" fill="currentColor">${whatsappIcon}</svg>${rtl ? "أو كلّمنا مباشرة على واتساب" : "Or chat with us on WhatsApp"}</a></p>
        </div>
        <form id="demo-form" class="demo-form" novalidate>
          <div class="honeypot" aria-hidden="true"><label for="website">Leave this field empty</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
          <div class="form-grid">
            ${textInput("name", "text", formText.name, formText.namePh, true, "name")}
            ${textInput("phone", "tel", formText.phone, formText.phonePh, true, "tel", "tel")}
            ${field("contact", `<fieldset id="contact" class="check-fieldset" aria-describedby="contact-error"><legend>${esc(formText.contact)}</legend><div class="check-grid segmented">${contactOptions.map(([value, text, checked]) => `<label class="check-option"><input type="radio" name="contact" value="${value}"${checked ? " checked" : ""}><span>${esc(text)}</span></label>`).join("")}</div></fieldset>`)}
            <div class="email-reveal" hidden>${textInput("email", "email", formText.email, formText.emailPh, true, "email", "email")}</div>
            ${field("interests", `<fieldset id="interests" class="check-fieldset"><legend>${esc(formText.interests)} <em>(${esc(formText.optional)})</em></legend><div class="check-grid">${formText.interestOptions.map((op) => `<label class="check-option"><input type="checkbox" name="interests" value="${esc(op)}"><span>${esc(op)}</span></label>`).join("")}</div></fieldset>`)}
            <details class="more-details">
              <summary>${esc(formText.more)} <em>(${esc(formText.optional)})</em></summary>
              <div class="form-grid">
                ${textInput("company", "text", formText.company, formText.companyPh, false, "organization")}
                ${field("message", `<label for="message">${esc(formText.message)} <em>(${esc(formText.optional)})</em></label><textarea id="message" name="message" rows="3" maxlength="1200" placeholder="${esc(formText.messagePh)}" aria-describedby="message-error"></textarea>`)}
              </div>
            </details>
            ${field("consent", `<label class="consent-label"><input id="consent" name="consent" type="checkbox" required aria-describedby="consent-error"><span>${esc(formText.consent)} <a href="${localPath("privacy")}">${labels.privacy}</a>.</span></label>`)}
          </div>
          <div id="form-status" class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
          <button class="button button-primary submit-button" type="submit"><span class="submit-label">${labels.sendRequest}</span><span class="submit-spinner" aria-hidden="true"></span></button>
        </form>
      </section></main>`;
  }
  // Short "call me back" form on the home page. It shares submitDemoForm with the demo page,
  // so only one form with id="demo-form" may exist per page.
  function callbackSection() {
    return `<section class="section callback-section" id="callback"><div class="callback-card">
        <div class="callback-copy"><p class="eyebrow">${rtl ? "مكالمة تعارف" : "A quick call"}</p><h2>${rtl ? "سيب رقمك ونكلمك" : "Leave your number, we'll call you"}</h2><p>${rtl ? "اسمك ورقمك فقط. نكلمك لنفهم احتياجك ونجاوب على أسئلتك." : "Just your name and number. We'll call to understand what you need and answer your questions."}</p></div>
        <form id="demo-form" class="callback-form" data-contact="Phone call" data-form-name="Quick callback" novalidate>
          <div class="honeypot" aria-hidden="true"><label for="website">Leave this field empty</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
          <div class="callback-fields">
            ${textInput("name", "text", formText.name, formText.namePh, true, "name")}
            ${textInput("phone", "tel", rtl ? "رقم الهاتف" : "Phone number", formText.phonePh, true, "tel", "tel")}
          </div>
          ${field("consent", `<label class="consent-label"><input id="consent" name="consent" type="checkbox" required aria-describedby="consent-error"><span>${esc(formText.consent)} <a href="${localPath("privacy")}">${labels.privacy}</a>.</span></label>`)}
          <div id="form-status" class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
          <button class="button button-primary submit-button" type="submit"><span class="submit-label">${rtl ? "كلموني" : "Call me back"}</span><span class="submit-spinner" aria-hidden="true"></span></button>
        </form>
      </div></section>`;
  }
  // Every claim below matches a feature in the roots_ai app. Do not add savings or accuracy figures.
  const rootyRoles = rtl ? [
    ["بوت محادثة", "اسأله بالعربية أو الإنجليزية، ويرد من بيانات شركتك وتقاريرها حسب صلاحياتك."],
    ["وكيل ذكاء اصطناعي", "يجهّز مسودات مثل الفواتير والأوامر، ويعرضها عليك أولًا، ولا ينفّذها إلا بعد موافقتك."],
    ["بحوث العمليات (OR)", "يحسب اقتراحات للإنتاج والمخزون والمدفوعات بنماذج رياضية، ويوضح سبب كل اقتراح."]
  ] : [
    ["Chatbot", "Ask in Arabic or English. It answers from your company's data and reports, within your permissions."],
    ["AI agent", "It prepares drafts such as invoices and orders, shows them to you first, and acts only after you confirm."],
    ["Operations research (OR)", "It uses mathematical models to suggest production, stock and payment decisions, with the reasons behind each one."]
  ];
  const rootyIcons = ["lang", "scope", "seed"];
  function rootyRoleCards() {
    return `<div class="rooty-roles">${rootyRoles.map(([title, text], i) => `<article class="principle"><span class="principle-blob" style="--pc:${hues[i]}">${iconSvg(rootyIcons[i])}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("")}</div>`;
  }
  function rootyTeaser() {
    return `<section class="section rooty-teaser"><div class="rooty-teaser-head">${sectionIntro(rtl ? "روتي · Roots AI" : "Rooty · Roots AI", rtl ? "روتي: بوت ووكيل ذكاء اصطناعي داخل ERPNext" : "Rooty: a chatbot and AI agent inside ERPNext", rtl ? "يرد على أسئلتك، ويجهّز المسودات، ويقترح قرارات محسوبة ببحوث العمليات (OR)." : "It answers questions, prepares drafts and suggests decisions calculated with operations research (OR).")}${rooty("laptop", "rooty-teaser-img")}</div>
      ${rootyRoleCards()}<div class="section-foot">${linkButton(rtl ? "اعرف روتي بيعمل إيه" : "See what Rooty can do", localPath("rooty"))}</div></section>`;
  }
  function rootyPage() {
    const models = rtl ? [
      ["خطة الإنتاج الأسبوعية", "تختار كميات المنتجات لتعظيم هامش المساهمة حسب المتاح.", "برمجة خطية بأعداد صحيحة · HiGHS"],
      ["جدولة أوامر الإنتاج", "ترتّب العمليات على محطات العمل لتقليل الأوامر المتأخرة.", "البرمجة بالقيود · OR-Tools CP-SAT"],
      ["نقل المخزون", "يقترح النقل من مخزن فيه فائض إلى مخزن فيه نقص قبل الشراء.", "مسألة النقل · OR-Tools"],
      ["مدفوعات الموردين", "يقترح ما يُدفع الآن وما يُؤجل عندما لا تكفي السيولة.", "مسألة الحقيبة · HiGHS"],
      ["عدد الموظفين المطلوب", "يقدّر عدد موظفي الكاشير والدعم لتقليل انتظار العملاء.", "نظرية الطوابير · Erlang C"],
      ["توقع السيولة", "يعرض نطاقًا متوقعًا للسيولة خلال 13 أسبوعًا.", "محاكاة Monte Carlo"]
    ] : [
      ["Weekly production plan", "Chooses product quantities to maximise contribution margin within what is available.", "Mixed-integer programming · HiGHS"],
      ["Production scheduling", "Orders operations across workstations to reduce late work orders.", "Constraint programming · OR-Tools CP-SAT"],
      ["Stock transfers", "Suggests moving stock from a warehouse with excess to one that is short before buying more.", "Transportation problem · OR-Tools"],
      ["Supplier payments", "Suggests what to pay now and what to move when cash is short.", "Knapsack problem · HiGHS"],
      ["Staffing levels", "Estimates cashier and support staffing to reduce customer waiting.", "Queueing theory · Erlang C"],
      ["Cash forecast", "Shows an expected range for cash over the next 13 weeks.", "Monte Carlo simulation"]
    ];
    const abilities = rtl
      ? ["الإجابة من المستندات والتقارير", "شرح الشاشة المفتوحة أمامك", "تجهيز مسودات الفواتير والأوامر وأوامر التشغيل", "استيراد البيانات من Excel وCSV", "قراءة الصور", "التحدث والاستماع"]
      : ["Answer from documents and reports", "Explain the screen you are on", "Prepare draft invoices, orders and work orders", "Import Excel and CSV data", "Read pictures", "Speak and listen"];
    const limits = rtl ? [
      ["صلاحياتك كما هي", "إجابات المحادثة تلتزم بصلاحيات المستخدم في النظام."],
      ["الموافقة لك", "يعرض التغيير أولًا، ولا ينفّذه إلا بعد تأكيدك. والمستندات الجديدة تُحفظ كمسودات دون اعتماد."],
      ["الاقتراح ليس ضمانًا", "تعتمد جودة الاقتراحات على بياناتك وإعدادات النظام، والقرار النهائي لفريقك."],
      ["كيف تُعالج البيانات؟", "تعتمد المحادثة على خدمة ذكاء اصطناعي خارجية تُحدد عند الإعداد. أما توصيات القرارات فتُحسب بقواعد ونماذج رياضية، لا بنموذج لغوي."]
    ] : [
      ["Your permissions apply", "Chat answers follow the user's permissions in the system."],
      ["You approve", "It shows each change first and acts only after you confirm. New documents are saved as drafts and are not submitted."],
      ["Suggestions, not guarantees", "Their quality depends on your data and setup, and your team makes the final decision."],
      ["How is data processed?", "Chat uses an external AI service chosen during setup. Decision recommendations are calculated with rules and mathematical models, not a language model."]
    ];
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.navRooty }])}${heroIntro("Roots AI", rtl ? "روتي: وكيل ذكاء اصطناعي داخل ERPNext" : "Rooty: an AI agent inside ERPNext", rtl ? "بوت يرد من بيانات شركتك، ووكيل يجهّز المسودات، وبحوث عمليات (OR) تساعدك على اتخاذ القرار." : "A chatbot that answers from your company's data, an agent that prepares drafts, and operations research (OR) that supports your decisions.", linkButton(labels.demoButton, localPath("request-demo")), "rooty:laptop", "Rooty · Roots AI")}
      <section class="section">${sectionIntro(rtl ? "ثلاثة أدوار" : "Three roles", rtl ? "بوت، ووكيل، وبحوث عمليات" : "Chatbot, agent and operations research")}${rootyRoleCards()}</section>
      <section class="section rooty-tint">${sectionIntro(rtl ? "الوكيل خطوة بخطوة" : "How the agent works", rtl ? "روتي يجهّز، وأنت توافق" : "Rooty prepares, you approve")}${workflow(rtl ? ["تطلب بالعربية أو الإنجليزية", "يقرأ البيانات المسموحة لك", "يعرض المسودة أو التغيير", "تؤكد قبل التنفيذ"] : ["Ask in Arabic or English", "It reads data you can access", "It shows the draft or change", "You confirm before it acts"])}
        <ul class="rooty-abilities">${abilities.map((text) => `<li>${esc(text)}</li>`).join("")}</ul></section>
      <section class="section">${sectionIntro(rtl ? "بحوث العمليات · OR" : "Operations research · OR", rtl ? "اقتراحات محسوبة، ليست تخمينًا" : "Calculated suggestions, not guesswork", rtl ? "بحوث العمليات تستخدم الرياضيات لمقارنة البدائل ضمن قيود عملك، مثل الوقت والمواد والسيولة. ومعها أدوات تحليل وتوقع أخرى." : "Operations research uses mathematics to compare options within limits such as time, materials and cash. Rooty pairs it with other analysis and forecasting tools.")}
        <div class="rooty-models">${models.map(([title, text, method]) => `<article class="principle"><h3>${esc(title)}</h3><p>${esc(text)}</p><small>${esc(method)}</small></article>`).join("")}</div></section>
      <section class="section rooty-tint">${sectionIntro(rtl ? "بوضوح" : "Good to know", rtl ? "أنت المتحكم" : "You stay in control")}
        <div class="rooty-limits">${limits.map(([title, text]) => `<article class="principle"><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("")}</div>
        <p class="about-note">${rtl ? "روتي على هذا الموقع شخصية تعريفية. المساعد نفسه يعمل داخل ERPNext، وتختلف المزايا المتاحة حسب التطبيقات والبيانات والإعداد." : "On this website, Rooty is a mascot. The assistant itself runs inside ERPNext, and available features depend on your apps, data and setup."}</p></section>
      ${ctaBand("Rooty · Roots AI")}
    </main>`;
  }
  // Project and trainee figures are the founder's own. The department list describes the
  // training we offer, not past trainees, so it carries no figures.
  // Factory ERP landing page. Problems, outcomes and factory types are the owner's own answers;
  // the "with the system" lines describe standard ERPNext manufacturing features.
  function factoryPage() {
    const problems = rtl ? [
      ["◈", "تكلفة المنتج غير معروفة", "التسعير يتم بالتقدير، فلا تعرف أي منتج يكسب وأي منتج يخسر.", "تُحسب التكلفة من قائمة المواد والخامات المصروفة فعليًا وتكلفة التشغيل لكل أمر إنتاج."],
      ["▦", "فروق في الجرد والخامات", "رصيد الدفاتر لا يطابق المخزن، والخامات تنفد فجأة وسط التشغيل.", "كل استلام وصرف وتحويل يُسجَّل في وقته، مع رصيد لكل مخزن وحد أدنى ينبّهك قبل نفاد الخامة."],
      ["◉", "الهالك غير مسجَّل", "لا أحد يعرف أين يحدث الهالك ولا كم يكلّف.", "يُسجَّل الهالك والمرفوض في كل أمر تشغيل وفحص جودة، فتعرف الكمية والسبب ومرحلة الإنتاج."],
      ["⌑", "الشغل على Excel والورق", "لكل قسم ملفه، والأرقام لا تتطابق بين المبيعات والمخزن والحسابات.", "المبيعات والمشتريات والمخازن والإنتاج والحسابات في نظام واحد، والرقم يُسجَّل مرة واحدة."]
    ] : [
      ["◈", "Product cost is unknown", "Prices are estimates, so you cannot tell which products make money.", "Cost comes from the bill of materials, the materials actually issued and the operating cost of each work order."],
      ["▦", "Stock and material differences", "Books do not match the warehouse, and materials run out mid-production.", "Every receipt, issue and transfer is recorded as it happens, with a balance per warehouse and reorder alerts."],
      ["◉", "Scrap is not recorded", "Nobody knows where scrap happens or what it costs.", "Scrap and rejects are recorded on each work order and quality inspection, with the quantity, reason and stage."],
      ["⌑", "Work runs on Excel and paper", "Each department keeps its own file, and sales, stock and accounts never agree.", "Sales, purchasing, stock, production and accounting share one system, so each number is entered once."]
    ];
    const outcomes = rtl
      ? [["◈", "يعرف التكلفة ويسعّر صح"], ["⌁", "يتابع المصنع من موبايله"], ["▦", "الجرد أدق"], ["↗", "التقارير أسرع"]]
      : [["◈", "Knows the cost and prices correctly"], ["⌁", "Follows the factory from the phone"], ["▦", "More accurate stock counts"], ["↗", "Faster reports"]];
    const industries = rtl ? [
      ["⚙", "تصنيع الفلاتر", "قوائم مواد متعددة المستويات للمكونات والتجميع."],
      ["◉", "تصنيع الشوكولاتة", "تتبّع التشغيلات وتواريخ الصلاحية."],
      ["▤", "التصنيع الغذائي", "تتبّع التشغيلات والصلاحية وفحص الجودة."],
      ["⌘", "تصنيع الملابس", "الأصناف بالمقاس واللون، وأوامر التشغيل."],
      ["⌑", "لوحات التوزيع الكهربائية", "تصنيع حسب الطلب بقائمة مواد لكل لوحة."],
      ["▣", "الموبيليا", "التصنيع حسب الطلب وتكلفة كل قطعة."]
    ] : [
      ["⚙", "Filter manufacturing", "Multi-level bills of materials for parts and assembly."],
      ["◉", "Chocolate manufacturing", "Batch tracking and expiry dates."],
      ["▤", "Food manufacturing", "Batch tracking, expiry and quality inspection."],
      ["⌘", "Clothing manufacturing", "Items by size and colour, and work orders."],
      ["⌑", "Electrical distribution panels", "Make-to-order with a bill of materials for each panel."],
      ["▣", "Furniture", "Make-to-order and the cost of each piece."]
    ];
    const steps = rtl ? [
      ["نفهم مصنعك", "نراجع المنتجات والخامات ومراحل الإنتاج والمخازن."],
      ["نجهّز البيانات", "الأصناف وقوائم المواد ومحطات العمل والأرصدة الافتتاحية."],
      ["نجرّب على أمر إنتاج حقيقي", "من صرف الخامات حتى المنتج التام وتكلفته."],
      ["ندرّب ونبدأ", "يتدرب كل فريق على دوره، ثم يبدأ التشغيل."]
    ] : [
      ["Understand your factory", "We review products, materials, production stages and warehouses."],
      ["Prepare the data", "Items, bills of materials, workstations and opening balances."],
      ["Test a real work order", "From material issue to finished goods and their cost."],
      ["Train and go live", "Each team learns its role, then you start."]
    ];
    const faq = rtl ? [
      ["هل النظام مناسب للمصانع الصغيرة؟", "نعم. ERPNext يناسب المصانع الصغيرة والمتوسطة، ويمكن البدء بالمخازن والإنتاج والحسابات ثم إضافة باقي الأقسام."],
      ["هل يحسب النظام تكلفة المنتج؟", "نعم. يحسبها من قائمة المواد والخامات المصروفة فعليًا وتكلفة التشغيل، ويمكن مقارنة التكلفة الفعلية بالتكلفة المخططة."],
      ["هل أقدر أنقل بياناتي من Excel؟", "نعم. ننقل الأصناف والعملاء والموردين والأرصدة الافتتاحية من ملفات Excel، ونراجعها معك قبل التشغيل."],
      ["هل أقدر أتابع المصنع من الموبايل؟", "نعم. النظام يعمل من متصفح الموبايل، وتقدر تتابع المخزون والإنتاج والمبيعات والتقارير حسب صلاحياتك."],
      ["هل يحتاج المصنع تغيير طريقة شغله؟", "نبدأ من طريقة شغلك الحالية، ونوضح ما يقدمه النظام كما هو وما يحتاج إعدادًا أو تطويرًا قبل البدء."]
    ] : [
      ["Is it suitable for small factories?", "Yes. ERPNext suits small and mid-sized factories. You can start with stock, production and accounting, then add other departments."],
      ["Does it calculate product cost?", "Yes. It uses the bill of materials, the materials actually issued and operating costs, and you can compare actual with planned cost."],
      ["Can I move my data from Excel?", "Yes. We import items, customers, suppliers and opening balances from Excel files and review them with you before going live."],
      ["Can I follow the factory from my phone?", "Yes. It works in the phone's browser, so you can follow stock, production, sales and reports within your permissions."],
      ["Do we have to change how we work?", "We start from how you work today and show what the system does as standard and what needs setup or development first."]
    ];
    return industryPage({
      key: "factory", crumb: rtl ? "المصانع" : "Factories", eyebrow: rtl ? "للمصانع" : "For factories",
      title: rtl ? "اعرف تكلفة منتجك، وتابع مصنعك من مكان واحد" : "Know what each product costs and run your factory from one place",
      lead: rtl ? "نظام ERP واحد يربط الخامات والإنتاج والمخازن والمبيعات والحسابات، فتعرف تكلفة كل منتج وتتابع مصنعك من أي مكان." : "One ERP system connects materials, production, stock, sales and accounts, so you know what each product costs and can follow your factory from anywhere.",
      mock: factoryMock(), problems,
      flow: { title: rtl ? "من الخامة إلى تكلفة المنتج" : "From raw material to product cost", text: rtl ? "كل خطوة في المصنع تُسجَّل في مكانها، فتتجمع التكلفة تلقائيًا بدل حسابها في آخر الشهر." : "Each step is recorded where it happens, so cost builds up automatically instead of being worked out at month end.", asks: rtl ? ["كم تكلفة المنتج الحقيقية؟", "هل الخامات تكفي أوامر التشغيل؟", "أين يزيد الهالك؟"] : ["What does each product really cost?", "Is there enough material for our work orders?", "Where is scrap increasing?"], steps: rtl ? [["▦", "الخامات"], ["⚙", "التشغيل"], ["◉", "الجودة"], ["▤", "المخزن"], ["◈", "التكلفة"]] : [["▦", "Materials"], ["⚙", "Production"], ["◉", "Quality"], ["▤", "Stock"], ["◈", "Cost"]] },
      outcomes, outcomesHead: rtl ? ["من خبرتنا مع المصانع", "ما يتغير مع صاحب المصنع بعد تشغيل النظام"] : ["From our work with factories", "What changes for the factory owner once the system runs"],
      outcomesNote: rtl ? "النتائج تختلف حسب بيانات كل مصنع والتزام فريقه بتسجيل الحركة." : "Results depend on each factory's data and on its team recording every movement.",
      groups: industries, groupsHead: rtl ? ["من خبرة المؤسس", "مصانع اشتغلنا معاها", "لكل صناعة احتياجات مختلفة، والنظام يُضبط عليها."] : ["From the founder's experience", "Factories we have worked with", "Each industry has its own needs, and the system is set up for them."],
      rootyPose: "think", rootyHead: rtl ? ["روتي يقترح خطة الإنتاج", "داخل ERPNext، يقترح روتي خطة الإنتاج الأسبوعية وجدولة أوامر التشغيل بنماذج بحوث العمليات (OR)، ويوضح سبب كل اقتراح، والقرار لفريقك."] : ["Rooty suggests the production plan", "Inside ERPNext, Rooty suggests the weekly production plan and work order scheduling using operations research (OR) models, explains each suggestion, and leaves the decision to your team."],
      steps, faq, faqTitle: rtl ? "أسئلة أصحاب المصانع" : "What factory owners ask",
      links: [["erpnext-modules/manufacturing", rtl ? "وحدة التصنيع" : "Manufacturing"], ["erpnext-modules/stock", rtl ? "المخزون" : "Stock"], ["erpnext-modules/quality", rtl ? "الجودة" : "Quality"], ["erpnext-modules/accounting", rtl ? "المحاسبة" : "Accounting"], ["services/migration", rtl ? "ترحيل البيانات" : "Data migration"]]
    });
  }
  // Distribution, wholesale and retail landing page. Problems, outcomes and customer types are the
  // owner's answers; "with the system" lines describe standard ERPNext features.
  function tradePage() {
    const problems = rtl ? [
      ["◈", "فلوس عند العملاء ومش متابعة", "مديونيات كتير، ومحدش عارف مين اتأخر في السداد وبكام.", "حد ائتمان وشروط دفع لكل عميل، وتقرير أعمار الديون، وكشوف حساب تتبعت للعملاء."],
      ["▦", "مخزون راكد ونواقص", "أصناف مركونة في المخزن، وأصناف تانية بتخلص والعميل مستني.", "حد إعادة طلب لكل صنف ومخزن، وطلبات شراء تلقائية، وتقرير بعمر المخزون يبيّن الراكد."],
      ["⌑", "الفروع والمخازن مش مترابطة", "كل فرع أو مخزن بيشتغل لوحده، والأرصدة مش واضحة.", "كل الفروع والمخازن في نظام واحد، مع تحويلات بينها ورصيد لكل مخزن وتقارير مجمّعة."],
      ["↗", "أسعار وخصومات متلخبطة", "كل مندوب أو كاشير بيبيع بسعر أو خصم مختلف.", "قوائم أسعار لكل فئة عملاء، وقواعد تسعير حسب الكمية، وحد أقصى للخصم على الصنف."]
    ] : [
      ["◈", "Customer debt nobody follows", "Many receivables, and nobody knows who is late or by how much.", "A credit limit and payment terms per customer, an ageing report and statements sent to customers."],
      ["▦", "Dead stock and shortages", "Some items sit unsold while others run out and customers wait.", "Reorder levels per item and warehouse, automatic purchase requests and a stock ageing report that shows what is not moving."],
      ["⌑", "Branches and warehouses not connected", "Each branch or warehouse works alone, and balances are unclear.", "All branches and warehouses in one system, with transfers, a balance per warehouse and combined reports."],
      ["↗", "Messy prices and discounts", "Each sales rep or cashier sells at a different price or discount.", "Price lists per customer group, quantity-based pricing rules and a maximum discount per item."]
    ];
    const outcomes = rtl
      ? [["◈", "يعرف مين عليه فلوس ويحصّل أسرع"], ["▦", "يعرف الصنف الراكد والمطلوب"], ["⌑", "يتابع كل الفروع من مكان واحد"], ["↗", "الأسعار والخصومات مضبوطة"]]
      : [["◈", "Knows who owes money and collects faster"], ["▦", "Knows what is not moving and what is needed"], ["⌑", "Follows every branch from one place"], ["↗", "Prices and discounts under control"]];
    const customers = rtl ? [
      ["⇩", "شركات التوزيع", "المناديب وأوامر البيع والتسليم والتحصيل لكل عميل."],
      ["▦", "تجار الجملة", "قوائم أسعار حسب الكمية وحدود ائتمان للعملاء."],
      ["▣", "المحلات ونقاط البيع", "كاشير مرتبط بالمخزون والحسابات، وإقفال لكل وردية."],
      ["⌘", "المستوردين", "تكلفة الشحن والجمارك على الصنف، والتعامل بالعملات الأجنبية."]
    ] : [
      ["⇩", "Distribution companies", "Sales reps, orders, delivery and collection for each customer."],
      ["▦", "Wholesalers", "Quantity-based price lists and customer credit limits."],
      ["▣", "Shops and points of sale", "Tills connected to stock and accounts, with a closing for each shift."],
      ["⌘", "Importers", "Shipping and customs added to item cost, and foreign-currency trading."]
    ];
    const faq = rtl ? [
      ["هل أقدر أحدد حد ائتمان لكل عميل؟", "نعم. تحدد حد الائتمان وشروط الدفع لكل عميل، وتتابع المتأخرات من تقرير أعمار الديون وكشف الحساب."],
      ["هل يدعم أكتر من فرع ومخزن؟", "نعم. لكل فرع أو مخزن رصيده، والتحويلات بينهم بتتسجل، والتقارير بتجمعهم أو بتفصلهم حسب اختيارك."],
      ["هل أقدر أبيع بأسعار مختلفة لكل عميل؟", "نعم. عن طريق قوائم أسعار لكل فئة عملاء وقواعد تسعير حسب الكمية أو العميل."],
      ["هل فيه كاشير لنقاط البيع؟", "نعم. شاشة نقطة البيع مرتبطة بالمخزون والحسابات، ولكل وردية إقفال يبيّن المبيعات وطرق الدفع."],
      ["هل أقدر أنقل بياناتي من Excel؟", "نعم. ننقل الأصناف والعملاء والموردين والأرصدة الافتتاحية من Excel، ونراجعها معك قبل التشغيل."]
    ] : [
      ["Can I set a credit limit per customer?", "Yes. Set a credit limit and payment terms per customer, and follow overdue balances in the ageing report and statements."],
      ["Does it support several branches and warehouses?", "Yes. Each branch or warehouse has its own balance, transfers are recorded, and reports combine or separate them."],
      ["Can I sell at different prices to different customers?", "Yes, with price lists per customer group and pricing rules by quantity or customer."],
      ["Is there a till for points of sale?", "Yes. The point-of-sale screen is connected to stock and accounts, and each shift has a closing that shows sales and payment methods."],
      ["Can I move my data from Excel?", "Yes. We import items, customers, suppliers and opening balances from Excel and review them with you before going live."]
    ];
    const steps = rtl ? [
      ["نفهم شغلك", "الفروع والمخازن والعملاء وطرق البيع والتحصيل."],
      ["نجهّز البيانات", "الأصناف وقوائم الأسعار والعملاء والأرصدة الافتتاحية."],
      ["نجرّب دورة كاملة", "من عرض السعر للتسليم والفاتورة والتحصيل."],
      ["ندرّب ونبدأ", "يتدرب كل فريق على دوره، ثم يبدأ التشغيل."]
    ] : [
      ["Understand your business", "Branches, warehouses, customers, and how you sell and collect."],
      ["Prepare the data", "Items, price lists, customers and opening balances."],
      ["Test a full cycle", "From quotation to delivery, invoice and payment."],
      ["Train and go live", "Each team learns its role, then you start."]
    ];
    return industryPage({
      key: "trade", crumb: rtl ? "التوزيع والجملة" : "Distribution and wholesale", eyebrow: rtl ? "للتوزيع والجملة ونقاط البيع" : "For distribution, wholesale and retail",
      title: rtl ? "اعرف مين عليه فلوس، وإيه اللي راكد في مخزنك" : "Know who owes you and what is sitting in your warehouse",
      lead: rtl ? "نظام ERP واحد يربط المبيعات والمخازن والفروع والتحصيل، فتعرف ديونك ومخزونك وأسعارك في أي وقت." : "One ERP system connects sales, warehouses, branches and collections, so you always know your receivables, stock and prices.",
      mock: tradeMock(), problems,
      flow: { title: rtl ? "من عرض السعر إلى التحصيل" : "From quotation to payment", text: rtl ? "كل خطوة في البيع بتتسجل مرة واحدة، فالمخزون والحسابات وديون العملاء بيتحدّثوا مع بعض." : "Each sales step is recorded once, so stock, accounts and customer balances update together.", asks: rtl ? ["مين عليه فلوس ومتأخر؟", "إيه الأصناف الراكدة وإيه اللي قرّب يخلص؟", "كل فرع باع كام؟"] : ["Who owes money and is late?", "Which items are not moving, and which are running out?", "How much did each branch sell?"], steps: rtl ? [["▣", "عرض سعر"], ["↗", "أمر بيع"], ["▦", "تسليم"], ["◈", "فاتورة"], ["⟳", "تحصيل"]] : [["▣", "Quote"], ["↗", "Order"], ["▦", "Delivery"], ["◈", "Invoice"], ["⟳", "Payment"]] },
      outcomes, outcomesHead: rtl ? ["من خبرتنا مع شركات التوزيع والمحلات", "ما يتغير مع صاحب الشركة بعد تشغيل النظام"] : ["From our work with distributors and shops", "What changes for the owner once the system runs"],
      outcomesNote: rtl ? "النتائج تختلف حسب بيانات كل شركة والتزام فريقها بتسجيل الحركة." : "Results depend on each company's data and on its team recording every transaction.",
      groups: customers, groupsHead: rtl ? ["من خبرة المؤسس", "شركات اشتغلنا معاها", "لكل نشاط طريقة بيع مختلفة، والنظام يُضبط عليها."] : ["From the founder's experience", "Businesses we have worked with", "Each business sells differently, and the system is set up to match."],
      rootyPose: "laptop", rootyHead: rtl ? ["روتي يقولك تبدأ تحصّل من مين", "داخل ERPNext، يرتّب روتي العملاء حسب أولوية التحصيل، وينبّهك للأصناف الراكدة والنواقص، ويقترح نقل المخزون بين المخازن قبل ما تشتري تاني. ويوضح سبب كل اقتراح، والقرار لفريقك."] : ["Rooty tells you whom to collect from first", "Inside ERPNext, Rooty ranks customers by collection priority, flags dead stock and shortages, and suggests moving stock between warehouses before buying more. It explains each suggestion, and your team decides."],
      steps, faq, faqTitle: rtl ? "أسئلة أصحاب شركات التوزيع والمحلات" : "What distributors and shop owners ask",
      links: [["erpnext-modules/selling", rtl ? "المبيعات" : "Selling"], ["erpnext-modules/stock", rtl ? "المخزون" : "Stock"], ["erpnext-modules/pos", rtl ? "نقطة البيع" : "Point of sale"], ["erpnext-modules/accounting", rtl ? "المحاسبة" : "Accounting"], ["services/migration", rtl ? "ترحيل البيانات" : "Data migration"]]
    });
  }
  // Illustrative product-in-a-dashboard panels for the industry pages (labelled as examples).
  function factoryMock() {
    const parts = rtl ? [["الخامات والهالك", 960], ["العمالة المباشرة", 180], ["مصاريف التشغيل", 180]] : [["Materials and scrap", 960], ["Direct labour", 180], ["Factory overheads", 180]];
    return `<figure class="ind-mock" aria-label="${rtl ? "مثال توضيحي لتكلفة منتج" : "Illustrative product cost"}"><figcaption><span>${rtl ? "تكلفة منتج" : "Product cost"}</span><em>${rtl ? "مثال توضيحي" : "Illustrative"}</em></figcaption>
      <p class="ind-mock-item">${rtl ? "كرسي خشب" : "Wooden chair"}</p><p class="ind-mock-total"><b><bdi>1,320</bdi></b> ${rtl ? "جنيه" : "EGP"}</p>
      <div class="ind-stack">${parts.map(([, v], i) => `<i class="c${i}" style="flex:${v}"></i>`).join("")}</div>
      <ul class="ind-legend">${parts.map(([t, v], i) => `<li><i class="c${i}"></i>${esc(t)}<b><bdi>${v.toLocaleString("en-US")}</bdi></b></li>`).join("")}</ul>
      <p class="ind-mock-note">${rtl ? "الخامات لوحدها 900 جنيه. يعني المكسب بسعر 1,500 هو 12% مش 40%." : "Materials alone are 900 EGP, so the margin at 1,500 is 12%, not 40%."} <a href="${articleHref("product-cost")}">${rtl ? "الحسبة كاملة" : "Full calculation"}</a></p></figure>`;
  }
  function tradeMock() {
    const rows = [["0–30", 180000], ["31–60", 95000], ["61–90", 60000], ["+90", 45000]];
    return `<figure class="ind-mock" aria-label="${rtl ? "مثال توضيحي لأعمار ديون العملاء" : "Illustrative receivables ageing"}"><figcaption><span>${rtl ? "أعمار ديون العملاء" : "Receivables ageing"}</span><em>${rtl ? "مثال توضيحي" : "Illustrative"}</em></figcaption>
      <p class="ind-mock-total"><b><bdi>380,000</bdi></b> ${rtl ? "جنيه عند العملاء" : "EGP owed by customers"}</p>
      <ul class="ind-bars">${rows.map(([d, v], i) => `<li><span>${d} ${rtl ? "يوم" : "days"}</span><i class="c${i}" style="width:${Math.round((v / 180000) * 100)}%"></i><b><bdi>${v.toLocaleString("en-US")}</bdi></b></li>`).join("")}</ul>
      <p class="ind-mock-note">${rtl ? "الدين اللي عدّى 90 يوم أصعب في التحصيل، فبيبقى عليه الأولوية." : "Debt older than 90 days is hardest to collect, so it comes first."} <a href="${articleHref("collect-receivables")}">${rtl ? "إزاي تحصّل أسرع" : "How to collect faster"}</a></p></figure>`;
  }
  function industryPage(cfg) {
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: cfg.crumb }])}
      <section class="ind-hero"><div class="ind-hero-copy"><p class="eyebrow">${esc(cfg.eyebrow)}</p><h1>${esc(cfg.title)}</h1><p class="ind-lead">${esc(cfg.lead)}</p>
        <div class="hero-actions">${linkButton(labels.demoButton, localPath("request-demo"))}<a class="button button-secondary" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">${rtl ? "كلّمنا على واتساب" : "Chat on WhatsApp"}</a></div></div>${cfg.mock}</section>
      <section class="section ind-compare">${sectionIntro(rtl ? "مشاكل بنقابلها" : "Problems we see", rtl ? "قبل النظام، ومعاه" : "Before the system, and with it")}
        <div class="ind-table" role="table"><div class="ind-row ind-row-head" role="row"><span role="columnheader">${rtl ? "المشكلة" : "Problem"}</span><span role="columnheader">${rtl ? "قبل" : "Before"}</span><span role="columnheader">${rtl ? "مع النظام" : "With the system"}</span></div>
        ${cfg.problems.map(([icon, head, pain, fix]) => `<div class="ind-row" role="row"><h3 role="cell"><span class="fx-icon">${iconSvg(icon)}</span>${esc(head)}</h3><p class="ind-before" role="cell" data-label="${rtl ? "قبل" : "Before"}">${esc(pain)}</p><p class="ind-after" role="cell" data-label="${rtl ? "مع النظام" : "With the system"}">${esc(fix)}</p></div>`).join("")}</div></section>
      <section class="section fx-flow-section"><div class="about-tiles"><article class="about-tile is-lead"><div class="about-tile-copy"><h2>${esc(cfg.flow.title)}</h2><p>${esc(cfg.flow.text)}</p><ul class="about-asks">${cfg.flow.asks.map((ask) => `<li>${esc(ask)}</li>`).join("")}</ul></div><div class="about-tile-side"><ol class="about-flow">${cfg.flow.steps.map(([icon, text]) => `<li><span>${iconSvg(icon)}</span>${esc(text)}</li>`).join("")}</ol></div></article></div></section>
      <section class="section ind-outcomes"><div class="ind-outcomes-band"><div>${sectionIntro(cfg.outcomesHead[0], cfg.outcomesHead[1])}<p class="ind-outcomes-note">${esc(cfg.outcomesNote)}</p></div><ul>${cfg.outcomes.map(([icon, text]) => `<li>${iconSvg(icon)}<span>${esc(text)}</span></li>`).join("")}</ul></div></section>
      <section class="section ind-groups">${sectionIntro(cfg.groupsHead[0], cfg.groupsHead[1], cfg.groupsHead[2])}<div class="ind-group-grid">${cfg.groups.map(([icon, head, text], i) => `<article><span class="principle-blob" style="--pc:${hues[i % hues.length]}">${iconSvg(icon)}</span><h3>${esc(head)}</h3><p>${esc(text)}</p></article>`).join("")}</div></section>
      <section class="section fx-rooty"><div class="fx-rooty-card">${rooty(cfg.rootyPose, "fx-rooty-img")}<div>${sectionIntro("Rooty · Roots AI", cfg.rootyHead[0], cfg.rootyHead[1])}${linkButton(rtl ? "اعرف روتي بيعمل إيه" : "See what Rooty can do", localPath("rooty"), true)}</div></div></section>
      <section class="section about-process">${sectionIntro(rtl ? "نبدأ إزاي؟" : "How we start", rtl ? "تعرف ماذا سيحدث في كل خطوة." : "Know what happens at every step.")}
        <ol class="about-steps">${cfg.steps.map(([head, text]) => `<li><h3>${esc(head)}</h3><p>${esc(text)}</p></li>`).join("")}</ol></section>
      ${relatedFor(cfg.key)}
      <section class="section ind-faq"><div class="ind-faq-head">${sectionIntro(rtl ? "أسئلة شائعة" : "Questions", cfg.faqTitle)}<p class="fx-links">${rtl ? "تفاصيل أكثر:" : "More detail:"} ${cfg.links.map(([path, text]) => `<a href="${localPath(path)}">${esc(text)}</a>`).join(" · ")}</p></div><div>${cfg.faq.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
      ${ctaBand(cfg.eyebrow)}
    </main>`;
  }
  // ---------- Articles ----------
  const articles = data.articles || [];
  const inLang = (item, l = lang) => Boolean(item.title[l === "ar" ? 1 : 0]);
  const langArticles = articles.filter((item) => inLang(item));
  // Link to an article in this language, or to its Arabic version when it exists only in Arabic.
  const articleHref = (slugName) => {
    const item = articles.find((entry) => entry.slug === slugName);
    return item && !inLang(item) ? `/ar/blog/${slugName}/` : localPath(`blog/${slugName}`);
  };
  const categoryName = (key) => choose((data.articleCategories || {})[key] || ["", ""]);
  const categoryIcon = { choose: "◎", manufacturing: "⚙", stock: "▦", sales: "↗" };
  const dateText = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(rtl ? "ar-EG-u-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const pickLang = (pair) => (Array.isArray(pair) ? pair[rtl ? 1 : 0] : pair);
  function blockText(b) {
    const parts = [b.h2, b.p, b.note, b.link].filter(Boolean).map(pickLang);
    for (const key of ["list", "ol"]) if (b[key]) parts.push(...pickLang(b[key]));
    if (b.table) parts.push(...pickLang(b.table.head), ...b.table.rows.flatMap((r) => pickLang(r)));
    return parts.join(" ");
  }
  function readMinutes(item) {
    const words = item.blocks.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
    return Math.max(2, Math.ceil(words / 170));
  }
  const readLabel = (item) => {
    const n = readMinutes(item);
    if (!rtl) return `${n} min read`;
    return n === 2 ? "دقيقتين قراءة" : n <= 10 ? `${n} دقايق قراءة` : `${n} دقيقة قراءة`;
  };
  function postCard(item, extra = "") {
    const href = localPath(`blog/${item.slug}`);
    return `<article class="blog-card${extra}" data-category="${item.category}"><a class="blog-card-top" href="${href}" data-cat="${item.category}" tabindex="-1" aria-hidden="true"><span>${iconSvg(categoryIcon[item.category] || "◈")}</span></a><div class="blog-card-body"><p class="blog-meta"><span class="blog-cat">${esc(categoryName(item.category))}</span><span>${esc(readLabel(item))}</span></p><h3><a href="${href}">${esc(choose(item.title))}</a></h3><p>${esc(choose(item.summary))}</p></div></article>`;
  }
  function blogIndex() {
    const featured = langArticles.find((item) => item.slug === data.featuredArticle) || langArticles[0];
    const rest = langArticles.filter((item) => item !== featured);
    const used = Object.keys(data.articleCategories || {}).filter((key) => langArticles.some((item) => item.category === key));
    const chips = used.length > 1 ? `<div class="blog-filter" role="group" aria-label="${rtl ? "تصفية حسب القسم" : "Filter by topic"}"><button type="button" aria-pressed="true" data-filter="all">${rtl ? "الكل" : "All"} <span>${langArticles.length}</span></button>${used.map((key) => `<button type="button" aria-pressed="false" data-filter="${key}">${esc(categoryName(key))} <span>${langArticles.filter((item) => item.category === key).length}</span></button>`).join("")}</div>` : "";
    const otherNote = !rtl && articles.length > langArticles.length ? `<p class="blog-other">More articles are available in Arabic. <a href="/ar/blog/" lang="ar">Read them in Arabic</a>.</p>` : "";
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: rtl ? "مقالات" : "Articles" }])}
      <section class="blog-head"><p class="eyebrow">${rtl ? "مقالات" : "Articles"}</p><h1>${rtl ? "دليل عملي لأصحاب الشركات والمصانع" : "A practical guide for business and factory owners"}</h1><p>${rtl ? "شرح بسيط من خبرتنا في تنفيذ أنظمة ERP: التكلفة والمخزون والمبيعات والتحصيل، وإزاي تختار النظام وتنفّذه صح." : "Plain guides from our ERP projects: cost, stock, sales and collection, and how to choose and implement a system."}</p></section>
      ${featured ? `<section class="blog-featured"><a class="blog-featured-card" href="${localPath(`blog/${featured.slug}`)}"><div><p class="blog-meta"><span class="blog-cat">${rtl ? "مقال مميز" : "Featured"} · ${esc(categoryName(featured.category))}</span><span>${esc(readLabel(featured))}</span></p><h2>${esc(choose(featured.title))}</h2><p>${esc(choose(featured.summary))}</p><span class="blog-featured-more">${rtl ? "اقرأ المقال ←" : "Read the article →"}</span></div><span class="blog-featured-art" aria-hidden="true">${iconSvg(categoryIcon[featured.category] || "◈")}</span></a></section>` : ""}
      <section class="section blog-list-section">${chips}<div class="blog-grid">${rest.map((item) => postCard(item)).join("")}</div>${otherNote}</section>
      ${ctaBand(rtl ? "مقالات" : "Articles")}
    </main>`;
  }
  function articlePage(item) {
    const title = choose(item.title);
    let section = 0;
    const toc = [];
    const block = (b) => {
      if (b.h2) { section += 1; toc.push(pickLang(b.h2)); return `<h2 id="s${section}">${esc(pickLang(b.h2))}</h2>`; }
      if (b.p) return `<p>${esc(pickLang(b.p))}</p>`;
      if (b.note) return `<p class="post-note">${esc(pickLang(b.note))}</p>`;
      if (b.list) return `<ul>${pickLang(b.list).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
      if (b.ol) return `<ol class="post-steps">${pickLang(b.ol).map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
      if (b.link) return `<p class="post-link"><a href="${b.to.startsWith("blog/") ? articleHref(b.to.slice(5)) : localPath(b.to)}">${esc(pickLang(b.link))}</a></p>`;
      if (b.table) {
        const head = pickLang(b.table.head);
        const total = b.table.total ? pickLang(b.table.total) : null;
        return `<div class="post-table"><table><thead><tr>${head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${pickLang(r).map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody>${total ? `<tfoot><tr><th colspan="${head.length - 1}">${esc(total[0])}</th><th>${esc(total[1])}</th></tr></tfoot>` : ""}</table></div>`;
      }
      if (b.compare) { const [a, c] = [b.compare[rtl ? 1 : 0], b.compare[rtl ? 3 : 2]]; return `<div class="post-compare">${[a, c].map(([h, v, t], i) => `<div class="${i ? "is-real" : ""}"><span>${esc(h)}</span><b>${esc(v)}</b><small>${esc(t)}</small></div>`).join("")}</div>`; }
      return "";
    };
    const body = item.blocks.map(block).join("");
    const keys = item.keys ? pickLang(item.keys) : [];
    const related = langArticles.filter((x) => x !== item && x.category === item.category).concat(langArticles.filter((x) => x !== item && x.category !== item.category)).slice(0, 3);
    const cta = {
      factory: [rtl ? "عايز تشوف ده على مصنعك؟" : "Want to see this in your factory?", rtl ? "شوف إزاي نظام ERP بيحسب التكلفة ويتابع الخامات والإنتاج والهالك." : "See how an ERP system tracks cost, materials, production and scrap.", "factory-erp", rtl ? "نظام ERP للمصانع" : "Factory ERP"],
      trade: [rtl ? "عايز تشوف ده على شركتك؟" : "Want to see this in your business?", rtl ? "شوف إزاي نظام ERP بيتابع الديون والمخزون والفروع والأسعار." : "See how an ERP system follows debt, stock, branches and prices.", "trade-erp", rtl ? "نظام ERP للتوزيع والجملة" : "Distribution ERP"],
      demo: [rtl ? "عايز تشوف النظام على شغلك؟" : "Want to see the system on your work?", rtl ? "احجز ديمو مجاني، ونشرحلك النظام على دورة شغل شبه شغلك." : "Book a free demo and we will walk through a workflow like yours.", "request-demo", labels.demoButton]
    }[item.cta || "demo"];
    const url = `https://digitalroots.pro${localPath(`blog/${item.slug}`)}`;
    const share = [["WhatsApp", `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${url}`)}`], ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`], ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`]];
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: rtl ? "مقالات" : "Articles", href: localPath("blog") }, { label: title }])}
      <article class="post" data-published="${item.published}">
        <header class="post-head"><p class="blog-meta"><span class="blog-cat">${esc(categoryName(item.category))}</span><span>${esc(readLabel(item))}</span></p><h1>${esc(title)}</h1><p class="post-lead">${esc(choose(item.summary))}</p><p class="post-date">Digital Roots · <time datetime="${item.published}">${esc(dateText(item.published))}</time></p></header>
        <div class="post-layout">
          <aside class="post-aside">${toc.length > 2 ? `<nav class="post-toc" aria-label="${rtl ? "محتوى المقال" : "In this article"}"><p>${rtl ? "في المقال ده" : "In this article"}</p><ol>${toc.map((t, i) => `<li><a href="#s${i + 1}">${esc(t)}</a></li>`).join("")}</ol></nav>` : ""}<div class="post-share"><p>${rtl ? "شارك المقال" : "Share"}</p>${share.map(([name, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${name}</a>`).join("")}</div></aside>
          <div class="post-main">${keys.length ? `<div class="post-keys"><p>${rtl ? "الخلاصة" : "Key points"}</p><ul>${keys.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></div>` : ""}<div class="post-body">${body}</div>
            <aside class="post-cta"><h2>${esc(cta[0])}</h2><p>${esc(cta[1])}</p><div class="hero-actions">${linkButton(cta[3], localPath(cta[2]))}${cta[2] !== "request-demo" ? linkButton(labels.demoButton, localPath("request-demo"), true) : ""}</div></aside></div>
        </div>
      </article>
      ${related.length ? `<section class="section post-related">${sectionIntro(rtl ? "اقرأ كمان" : "Read next", rtl ? "مقالات قريبة من الموضوع" : "Related articles")}<div class="blog-grid">${related.map((x) => postCard(x)).join("")}</div></section>` : ""}
    </main>`;
  }
  function relatedFor(page) {
    const list = langArticles.filter((item) => (item.pages || []).includes(page)).slice(0, 3);
    return list.length ? `<section class="section ind-reads">${sectionIntro(rtl ? "مقالات مفيدة" : "Useful reading", rtl ? "اقرأ قبل ما تقرر" : "Read before you decide")}<div class="blog-grid">${list.map((item) => postCard(item)).join("")}</div></section>` : "";
  }
  function aboutPage() {
    const n = (value) => `<bdi dir="ltr">${value}</bdi>`;
    const founder = rtl ? "محمد سيد" : "Mohamed Sayed";
    const stats = rtl ? [
      ["+35", "مشروعًا تمت إدارته", "صناعات مختلفة"],
      ["+25", "مشروعًا تم تنفيذه", "صناعات مختلفة · مصر والسعودية"],
      ["+1,140", "متدرب", "من فرق وتخصصات مختلفة"],
      ["4", "دول", "مصر · السعودية · ليبيا · المغرب"]
    ] : [
      ["35+", "projects managed", "Different industries"],
      ["25+", "projects implemented", "Different industries · Egypt and Saudi Arabia"],
      ["1,140+", "people trained", "Different teams and specialisms"],
      ["4", "countries", "Egypt · Saudi Arabia · Libya · Morocco"]
    ];
    const sectors = rtl ? [
      { title: "الصناعات المختلفة", text: "من دخول الخامات إلى خروج المنتج، تتابع الإنتاج والمخزون والتكلفة في مكان واحد.", asks: ["كم تكلفة المنتج الحقيقية؟", "هل الخامات تكفي أوامر التشغيل؟", "أين يزيد الهالك؟"], flow: [["▦", "الخامات"], ["⚙", "التشغيل"], ["◉", "الجودة"], ["▤", "المخزن"], ["◈", "التكلفة"]] },
      { title: "البيع والتجارة", text: "اربط البيع بالمخزون والتحصيل، من عرض السعر إلى السداد.", fields: ["التوزيع", "تجارة الجملة", "نقاط البيع"], asks: ["ما الأصناف الراكدة؟", "من تأخر في السداد؟"], flow: [["▣", "عرض سعر"], ["↗", "بيع"], ["▦", "تسليم"], ["◈", "تحصيل"]] },
      { title: "الخدمات", text: "تابع الاتفاق والتنفيذ والفريق والفواتير في دورة واحدة.", asks: ["ما الذي نُفّذ ولم يُفوتر؟", "هل الفريق محمّل فوق طاقته؟", "أي مشروع تجاوز ميزانيته؟", "متى ينتهي كل عقد؟"], flow: [["▣", "اتفاق"], ["⌑", "تنفيذ"], ["◈", "فاتورة"], ["⌁", "متابعة"]] }
    ] : [
      { title: "Manufacturing industries", text: "From raw materials to finished products, follow production, stock and cost in one place.", asks: ["What does each product really cost?", "Is there enough material for our work orders?", "Where is scrap increasing?"], flow: [["▦", "Materials"], ["⚙", "Production"], ["◉", "Quality"], ["▤", "Stock"], ["◈", "Cost"]] },
      { title: "Sales and trading", text: "Connect sales with stock and collections, from quotation to payment.", fields: ["Distribution", "Wholesale", "Point of sale"], asks: ["Which items are not moving?", "Who is late to pay?"], flow: [["▣", "Quote"], ["↗", "Sale"], ["▦", "Delivery"], ["◈", "Payment"]] },
      { title: "Services", text: "Follow agreements, delivery, teams and billing in one cycle.", asks: ["What is done but not yet billed?", "Is the team overloaded?", "Which project is over budget?", "When does each contract end?"], flow: [["▣", "Agreement"], ["⌑", "Delivery"], ["◈", "Invoice"], ["⌁", "Follow-up"]] }
    ];
    const departments = rtl ? [
      ["⚙", "الإنتاج والتشغيل", "أوامر التشغيل وصرف الخامات وتسجيل الإنتاج"],
      ["↗", "المبيعات", "عروض الأسعار وأوامر البيع ومتابعة العملاء"],
      ["▦", "المخازن", "الاستلام والصرف والتحويل والجرد"],
      ["◈", "الحسابات والمالية", "الفواتير والتحصيل والقيود والتقارير"],
      ["⇩", "المشتريات", "طلبات وأوامر الشراء ومتابعة الموردين"],
      ["◉", "الجودة", "الفحص وتسجيل النتائج والمرفوضات"],
      ["⟳", "الصيانة", "مواعيد الصيانة والزيارات والأعطال"],
      ["♧", "الموارد البشرية", "الحضور والإجازات والرواتب"],
      ["⌁", "خدمة العملاء", "تسجيل الطلبات ومتابعتها حتى الحل"],
      ["⌑", "الإدارة", "متابعة المؤشرات وقراءة التقارير"]
    ] : [
      ["⚙", "Production", "Work orders, material issue and output"],
      ["↗", "Sales", "Quotations, sales orders and customer follow-up"],
      ["▦", "Warehouses", "Receipts, issues, transfers and stock counts"],
      ["◈", "Accounting and finance", "Invoices, collections, entries and reports"],
      ["⇩", "Purchasing", "Purchase requests, orders and supplier follow-up"],
      ["◉", "Quality", "Inspections, results and rejected items"],
      ["⟳", "Maintenance", "Schedules, visits and breakdowns"],
      ["♧", "Human resources", "Attendance, leave and payroll"],
      ["⌁", "Customer service", "Logging requests and following them to resolution"],
      ["⌑", "Management", "Tracking indicators and reading reports"]
    ];
    const steps = rtl ? [
      ["نفهم دورة العمل", "نراجع الخطوات والأدوار والبيانات مع فريقك."],
      ["نتفق على النطاق", "نوضح ما يقدمه ERPNext وما يحتاج إعدادًا أو تطويرًا."],
      ["نجهّز ونختبر", "نضبط النظام ونختبره على حالات من شغلك."],
      ["ندرّب ونبدأ", "يتدرب كل فريق على دوره، ثم يبدأ التشغيل."]
    ] : [
      ["Understand the work", "We review steps, roles and data with your team."],
      ["Agree the scope", "We show what ERPNext covers and what needs setup or development."],
      ["Set up and test", "We configure the system and test it with cases from your work."],
      ["Train and go live", "Each team learns its role, then you start."]
    ];
    const flow = (items) => `<ol class="about-flow">${items.map(([icon, text]) => `<li><span>${iconSvg(icon)}</span>${esc(text)}</li>`).join("")}</ol>`;
    // Only fields the founder has confirmed working in.
    const fields = (items) => items ? `<div class="about-fields"><p>${rtl ? "من خبرة المؤسس" : "From the founder's experience"}</p><ul>${items.map((text) => `<li>${esc(text)}</li>`).join("")}</ul></div>` : "";
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.navAbout }])}
      <section class="about-hero">
        <div class="about-panel">
          <div class="about-copy"><p class="eyebrow">${labels.navAbout}</p>
            <h1>${rtl ? "نفهم شغلك قبل أن نبني نظامك." : "We learn how you work before we build your system."}</h1>
            <p class="about-lead">${rtl ? "كيف تُصنع منتجاتك؟ كيف تبيع وتقدّم خدماتك؟ وأين يتعطل العمل؟ نبدأ من هنا، ثم ننفّذ النظام وندرّب فريقك عليه." : "How do you make, sell and deliver? Where does work get stuck? We start there, then implement the system and train your team to use it."}</p>
            <div class="hero-actions">${linkButton(labels.demoButton, localPath("request-demo"))}<a class="button button-secondary" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">${rtl ? "كلّمنا على واتساب" : "Chat on WhatsApp"}</a></div></div>
          <figure class="about-photo"><img src="/assets/team/mohamed-sayed-1000.webp" srcset="/assets/team/mohamed-sayed-560.webp 560w, /assets/team/mohamed-sayed-1000.webp 1000w" sizes="(max-width: 920px) 100vw, 600px" width="1000" height="1250" fetchpriority="high" alt="${rtl ? "محمد سيد، مؤسس Digital Roots Solutions" : "Mohamed Sayed, founder of Digital Roots Solutions"}">
            <figcaption><b>${founder}</b><span>${rtl ? "مؤسس Digital Roots Solutions" : "Founder, Digital Roots Solutions"}</span><small>${rtl ? "خبرة في مشروعات ERP والتجارة الإلكترونية منذ 2019" : "ERP and e-commerce projects since 2019"}</small></figcaption></figure>
        </div>
        <dl class="about-stats">${stats.map(([value, text, note]) => `<div><dt>${esc(text)}<small>${esc(note)}</small></dt><dd><bdi dir="ltr" data-count="${value.replace(/\D/g, "")}">${value}</bdi></dd></div>`).join("")}</dl>
        <p class="about-note">${rtl ? "الأرقام تمثل الخبرة المهنية للمؤسس منذ 2019." : "Figures represent the founder's professional experience since 2019."}</p>
      </section>
      <section class="section about-sectors">${sectionIntro(rtl ? "القطاعات" : "Sectors", rtl ? "نبدأ من الأسئلة التي تشغلك." : "We start with the questions that matter to you.", rtl ? "لكل قطاع دورة عمل مختلفة. هذه أمثلة لأسئلة نجهّز النظام ليساعدك على إجابتها." : "Every sector works differently. These are examples of questions we set up the system to help you answer.")}
        <div class="about-tiles">${sectors.map((item, i) => `<article class="about-tile${i ? "" : " is-lead"}"><div class="about-tile-copy"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p><ul class="about-asks">${item.asks.map((ask) => `<li>${esc(ask)}</li>`).join("")}</ul></div><div class="about-tile-side">${fields(item.fields)}${flow(item.flow)}${i === 0 ? linkButton(rtl ? "نظام ERP للمصانع" : "Factory ERP", localPath("factory-erp"), true) : i === 1 ? linkButton(rtl ? "نظام ERP للتوزيع والجملة" : "Distribution ERP", localPath("trade-erp"), true) : ""}</div></article>`).join("")}</div>
        <ul class="about-more">
          <li>${iconSvg("⌘")}<span><b>${rtl ? "التجارة الإلكترونية" : "E-commerce"}</b>${rtl ? "ربط المتجر بالطلبات والمخزون والحسابات" : "Connecting the store to orders, stock and accounts"}</span></li>
          <li>${iconSvg("heart")}<span><b>${rtl ? "القطاع الطبي" : "Healthcare"}</b>${rtl ? "أكثر من 20 مشروعًا في مصر وليبيا والمغرب" : "More than 20 projects in Egypt, Libya and Morocco"}</span></li>
        </ul></section>
      <section class="section about-training"><div class="about-training-copy">${sectionIntro(rtl ? "التدريب" : "Training", rtl ? "كل إدارة تتدرب على شغلها." : "Every department learns its own work.", rtl ? "لا يحتاج أمين المخزن إلى تدريب المحاسب نفسه. نقسّم التدريب حسب دور كل فريق ومهامه اليومية." : "A storekeeper does not need the same training as an accountant. We plan training around each team's role and daily tasks.")}
          <p class="about-breakdown"><b>${rtl ? "ضمن خبرة التدريب السابقة" : "Previous training experience includes"}</b>${rtl ? `${n("+220")} متخصص مبيعات، و${n("+170")} محاسب، و${n("+750")} من الأطباء والتمريض.` : "220+ sales specialists, 170+ accountants, and 750+ doctors and nurses."}</p></div>
        <ul class="about-departments">${departments.map(([icon, title, text]) => `<li>${iconSvg(icon)}<span><b>${esc(title)}</b>${esc(text)}</span></li>`).join("")}</ul></section>
      <section class="section about-process">${sectionIntro(rtl ? "طريقة العمل" : "How we work", rtl ? "تعرف ماذا سيحدث في كل خطوة." : "Know what happens at every step.")}
        <ol class="about-steps">${steps.map(([title, text]) => `<li><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join("")}</ol></section>
      ${ctaBand(rtl ? "الخطوة الأولى" : "First step")}
    </main>`;
  }
  function privacyPage() {
    return `<main id="main-content">${breadcrumb([{ label: labels.breadcrumbHome, href: localPath() }, { label: labels.privacy }])}${heroIntro(labels.privacy, labels.privacyTitle, labels.privacyIntro)}<article class="privacy-content"><h2>${rtl ? "ما الذي نجمعه؟" : "What do we collect?"}</h2><p>${labels.privacyPara}</p><h2>${rtl ? "الوصول والاحتفاظ" : "Access and retention"}</h2><p>${labels.privacyRetention}</p><h2>${rtl ? "الاستفسارات" : "Questions"}</h2><p>${labels.privacyContact}</p><p><a href="${phoneHref}">01001935187</a> · <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp 01551533177</a></p><p class="disclaimer">${esc(labels.officialDisclaimer)}</p></article></main>`;
  }
  function notFound() {
    return `<main id="main-content" class="not-found">${heroIntro(labels.noPage, labels.noPage, rtl ? "الرابط الذي وصلت إليه تغيّر أو كُتب بشكل غير صحيح." : "The link you followed has changed or was mistyped.", "", "rooty:think")}${linkButton(labels.backHome, localPath())}</main>`;
  }
  // Search titles: [English, Arabic], worded the way people search. Visible headings do not change.
  const searchTitles = {
    "": ["ERP system for companies and factories in Egypt", "نظام ERP لإدارة الشركات والمصانع في مصر"],
    "services": ["ERPNext implementation and development services", "خدمات تنفيذ وتطوير ERPNext"],
    "erpnext-modules": ["ERPNext modules for your business", "وحدات نظام ERPNext للشركات"],
    "request-demo": ["Book a free ERPNext demo", "احجز ديمو مجاني لنظام ERPNext"],
    "about": ["About us: ERP experience since 2019", "من نحن: خبرة في أنظمة ERP منذ 2019"],
    "erpnext-modules/accounting": ["Accounting software on ERPNext", "برنامج محاسبة للشركات على ERPNext"],
    "erpnext-modules/crm": ["CRM for customers and sales opportunities", "نظام CRM لإدارة العملاء وفرص البيع"],
    "erpnext-modules/selling": ["Sales and quotation management software", "برنامج إدارة المبيعات وعروض الأسعار"],
    "erpnext-modules/buying": ["Purchasing and supplier management software", "برنامج إدارة المشتريات والموردين"],
    "erpnext-modules/stock": ["Warehouse and inventory management software", "برنامج إدارة المخازن والمخزون"],
    "erpnext-modules/manufacturing": ["ERPNext manufacturing module", "وحدة التصنيع في ERPNext"],
    "factory-erp": ["Factory ERP in Egypt", "نظام ERP للمصانع في مصر"],
    "trade-erp": ["ERP for distribution and wholesale in Egypt", "نظام ERP لشركات التوزيع والجملة في مصر"],
    "blog": ["ERP articles for companies and factories", "مقالات عن أنظمة ERP للشركات والمصانع"],
    "blog/product-cost": ["How to calculate real product cost in a factory", "طريقة حساب تكلفة المنتج في المصنع بمثال عملي"],
    "erpnext-modules/projects": ["Project and cost management software", "برنامج إدارة المشاريع والتكاليف"],
    "erpnext-modules/hrms": ["HR, attendance and payroll software", "برنامج موارد بشرية وحضور ورواتب"],
    "erpnext-modules/pos": ["Point of sale connected to your stock", "برنامج نقاط بيع مرتبط بالمخزون"],
    "erpnext-modules/assets": ["Fixed asset management software", "برنامج إدارة الأصول الثابتة"],
    "erpnext-modules/quality": ["Quality inspection and management system", "نظام إدارة الجودة والفحص"],
    "erpnext-modules/support": ["Customer service and ticketing system", "نظام خدمة العملاء وتذاكر الدعم"],
    "erpnext-modules/e-commerce": ["Online sales connected to your ERP", "تجارة إلكترونية مرتبطة بنظام ERP"],
    "erpnext-modules/maintenance": ["Maintenance management software", "برنامج إدارة الصيانة الدورية"],
    "services/implementation": ["ERPNext implementation in Egypt", "تنفيذ نظام ERPNext للشركات في مصر"],
    "services/customization": ["ERPNext customization and development", "تخصيص وتطوير نظام ERPNext"],
    "services/migration": ["Data migration to ERPNext", "نقل وترحيل البيانات إلى ERPNext"],
    "services/integration": ["ERPNext integration with other systems", "ربط ERPNext بالأنظمة الأخرى"],
    "services/deployment": ["ERPNext hosting and deployment", "استضافة وتشغيل نظام ERPNext"],
    "services/training": ["ERPNext training for your team", "تدريب الموظفين على نظام ERPNext"],
    "services/support": ["ERPNext technical support", "دعم فني لنظام ERPNext"],
    "services/online-store": ["Online store connected to ERPNext", "إنشاء متجر إلكتروني مرتبط بـ ERPNext"],
    "services/mobile-apps": ["Mobile app development for businesses", "تطوير تطبيقات موبايل للشركات"],
    "services/pwa-apps": ["PWA development for businesses", "تطوير تطبيقات PWA للشركات"]
  };
  function updateMeta(title, description) {
    document.title = `${title} | Digital Roots`;
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement("meta");
      ogLocale.setAttribute("property", "og:locale");
      document.head.append(ogLocale);
    }
    ogLocale.content = rtl ? "ar_EG" : "en_US";
    if (isNotFound) return;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = new URL(localPath(currentSuffix), location.origin).href;
    for (const [hreflang, href] of [["ar", `/${currentSuffix ? `${currentSuffix}/` : ""}`], ["en", `/${currentSuffix ? `${currentSuffix}/` : ""}`]]) {
      let link = document.querySelector(`link[hreflang="${hreflang}"]`);
      if (!link) {
        link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = hreflang;
        document.head.append(link);
      }
      link.href = new URL(`/${hreflang}${href}`, location.origin).href;
    }
    // Prerendered pages already carry fuller structured data; keep it.
    let ld = document.getElementById("site-structured-data");
    if (ld?.textContent) return;
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "site-structured-data";
      ld.type = "application/ld+json";
      document.head.append(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: data.brand,
      url: `${location.origin}/`,
      logo: `${location.origin}/digital-roots-solutions-logo/png/app-icon.png`,
      telephone: "+201001935187",
      sameAs: [facebookHref]
    });
  }
  // Where the visitor came from: the latest tagged link (utm_*), otherwise the first external
  // site. Kept on the device, ignored after 30 days, and sent only with a submitted form.
  // Click identifiers such as fbclid are never stored.
  const sourceKey = "drs-source";
  const sourceMaxAge = 30 * 24 * 60 * 60 * 1000;
  const sourceFields = [["utm_source", "Source"], ["utm_medium", "Medium"], ["utm_campaign", "Campaign"], ["utm_content", "Ad"], ["utm_term", "Term"]];
  const cleanSource = (text) => String(text || "").replace(/[^\p{L}\p{M}\p{N} _.+/-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 100);
  function readSource() {
    try {
      const saved = JSON.parse(localStorage.getItem(sourceKey));
      if (saved && Date.now() - saved.at < sourceMaxAge) return saved;
      localStorage.removeItem(sourceKey);
    } catch {}
    return null;
  }
  function captureSource() {
    try {
      const query = new URLSearchParams(location.search);
      const found = {};
      for (const [param, label] of sourceFields) {
        const text = cleanSource(query.get(param));
        if (text) found[label] = text;
      }
      if (!Object.keys(found).length) {
        if (readSource() || !document.referrer) return;
        const host = new URL(document.referrer).hostname;
        if (!host || host === location.hostname) return;
        found.Referrer = cleanSource(host);
      }
      found["Landing page"] = cleanSource(location.pathname);
      localStorage.setItem(sourceKey, JSON.stringify({ at: Date.now(), found }));
    } catch {}
  }
  function sourceNotes(formName) {
    const found = readSource()?.found || { Source: "Direct or unknown" };
    return [["Form", formName], ...Object.entries(found)]
      .map(([label, text]) => `${cleanSource(label)}: ${cleanSource(text)}`).join(" | ").slice(0, 1000);
  }
  function enhance() {
    captureSource();
    document.addEventListener("click", (event) => {
      const link = event.target.closest?.('a[href^="https://wa.me/"], a[href^="tel:"]');
      if (link) track("Contact");
    });
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");
    menuButton?.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? labels.menuClose : labels.menuOpen);
      nav.classList.toggle("is-open", open);
    });
    nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", labels.menuOpen);
    }));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav?.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", labels.menuOpen);
        menuButton?.focus();
      }
    });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      const revealTargets = document.querySelectorAll([
        ".section-heading",
        ".journey-card",
        ".content-card",
        ".principle",
        ".stat",
        ".service-rail li",
        ".proof-steps",
        ".feature-card",
        ".workflow li",
        ".example-panel",
        ".screenshot-gallery figure",
        ".supplied-image-section figure",
        ".phone",
        ".about-tile",
        ".about-departments li",
        ".about-steps li",
        ".fx-problem",
        ".blog-card",
        ".ind-row",
        ".related-links > a",
        ".implementation-list li",
        ".kpi-list li",
        ".benefit-grid article",
        ".faq-item"
      ].join(","));
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
      revealTargets.forEach((element, index) => {
        element.classList.add("motion-reveal");
        element.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
        revealObserver.observe(element);
      });
    }
    // Count up once, when the number is first seen. Signs and separators ("+1,140") stay in
    // place, the final text is restored exactly, and counting waits for the splash screen.
    document.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count);
      if (reducedMotion || !("IntersectionObserver" in window)) return;
      const finalText = counter.textContent;
      const show = (value) => finalText.replace(/[\d,]+/, finalText.includes(",") ? value.toLocaleString("en-US") : String(value));
      counter.textContent = show(0);
      const run = () => {
        const splash = document.getElementById("splash");
        if (splash && !splash.classList.contains("is-done")) { setTimeout(run, 100); return; }
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, Math.max(0, now - start) / 1300);
          counter.textContent = t < 1 ? show(Math.round(target * (1 - Math.pow(1 - t, 3)))) : finalText;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        run();
      }, { threshold: 0.6 }).observe(counter);
    });
    // Header state, scroll progress and the process path drawing.
    const siteHeader = document.querySelector(".site-header");
    const processSteps = document.querySelector(".proof-steps");
    let scrollQueued = false;
    const onScroll = () => {
      scrollQueued = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      siteHeader?.classList.toggle("is-scrolled", scrollY > 24);
      siteHeader?.style.setProperty("--progress", max > 0 ? (scrollY / max).toFixed(4) : "0");
      if (processSteps) {
        const rect = processSteps.getBoundingClientRect();
        const draw = reducedMotion ? 1 : Math.min(1, Math.max(0, (innerHeight - rect.top) / (innerHeight * .6)));
        processSteps.style.setProperty("--draw", draw.toFixed(3));
      }
    };
    addEventListener("scroll", () => {
      if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
    if (finePointer && !reducedMotion) {
      // Spotlight + gentle 3D tilt on cards.
      document.querySelectorAll(".spot, [data-tilt]").forEach((surface) => {
        surface.addEventListener("pointermove", (event) => {
          const rect = surface.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          surface.style.setProperty("--mx", `${x * 100}%`);
          surface.style.setProperty("--my", `${y * 100}%`);
          if (surface.hasAttribute("data-tilt")) {
            surface.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
            surface.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
          }
        });
        surface.addEventListener("pointerleave", () => {
          surface.style.setProperty("--rx", "0deg");
          surface.style.setProperty("--ry", "0deg");
        });
      });
      // Magnetic buttons.
      document.querySelectorAll("[data-magnetic], .header-cta").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          const rect = button.getBoundingClientRect();
          button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.18}px ${(event.clientY - rect.top - rect.height / 2) * 0.3}px`;
        });
        button.addEventListener("pointerleave", () => { button.style.translate = ""; });
      });
    }
    const canvas = document.querySelector(".roots-canvas");
    // The animated roots are decoration: start them once the page has loaded and the browser is idle.
    if (canvas) {
      const startRoots = () => ("requestIdleCallback" in window ? requestIdleCallback(() => growRoots(canvas, reducedMotion), { timeout: 2000 }) : setTimeout(() => growRoots(canvas, reducedMotion), 300));
      if (document.readyState === "complete") startRoots(); else addEventListener("load", startRoots, { once: true });
    }
    document.querySelector(".theme-toggle")?.addEventListener("click", (event) => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      const apply = () => {
        document.documentElement.dataset.theme = next;
        document.querySelector('meta[name="theme-color"]').content = next === "dark" ? "#04130e" : "#f6f2e8";
      };
      try { localStorage.setItem("drs-theme", next); } catch { /* Storage may be unavailable in private browsing. */ }
      const button = event.currentTarget;
      button.setAttribute("aria-label", next === "dark" ? labels.themeLight : labels.themeDark);
      button.title = next === "dark" ? labels.themeLight : labels.themeDark;
      if (document.startViewTransition && !reducedMotion) {
        const rect = button.getBoundingClientRect();
        document.documentElement.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
        document.documentElement.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
        document.startViewTransition(apply);
      } else {
        apply();
      }
    });
    // Sound toggle.
    document.querySelector(".sound-toggle")?.addEventListener("click", (event) => {
      sound.on = !sound.on;
      event.currentTarget.setAttribute("aria-pressed", String(sound.on));
      try { localStorage.setItem("drs-sound", sound.on ? "on" : "off"); } catch { /* optional */ }
      sound.play("toggle");
    });
    // Every click plants a little burst of leaves and light, with a soft note.
    document.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest("input, textarea, select, .rooty-hero")) return;
      burst(event.clientX, event.clientY, finePointer ? 10 : 7);
      sound.play("click");
    });
    // Rooty in the home hero changes pose and says something new on each click.
    const hero = document.querySelector(".rooty-hero");
    if (hero) {
      let line = 0;
      const img = hero.querySelector("img");
      const bubble = hero.querySelector(".rooty-bubble");
      const preload = () => rootyLines.forEach(([pose]) => { const pre = new Image(); pre.src = rootySrc(pose); });
      hero.addEventListener("pointerenter", preload, { once: true });
      hero.addEventListener("focus", preload, { once: true });
      hero.addEventListener("click", (event) => {
        line = (line + 1) % rootyLines.length;
        const [pose, text] = rootyLines[line];
        img.src = rootySrc(pose);
        bubble.textContent = text;
        hero.classList.remove("is-popping"); void hero.offsetWidth; hero.classList.add("is-popping");
        const rect = img.getBoundingClientRect();
        burst(event.clientX || rect.left + rect.width / 2, event.clientY || rect.top + rect.height / 3, pose === "throw" ? 26 : 16);
        sound.play(pose === "throw" ? "party" : "hello");
      });
    }
    // Rooty pops in when his section scrolls into view.
    const rootyWatch = document.querySelectorAll(".rooty-deco, .rooty-runner, .rooty-peek, .rooty-wrench");
    if ("IntersectionObserver" in window) {
      const rootyObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.rootyKids.forEach((kid) => kid.classList.add("is-in")); rootyObserver.unobserve(entry.target); }
      }), { threshold: 0.2 });
      // Watch the parent: some Rooty poses start off-screen, waiting to slide in.
      rootyWatch.forEach((el) => { const host = el.closest("section, .cta-wrap") || el; (host.rootyKids = host.rootyKids || []).push(el); rootyObserver.observe(host); });
    } else rootyWatch.forEach((el) => el.classList.add("is-in"));
    // Rooty as the mouse: a precise dot plus a trailing Rooty head that reacts.
    if (finePointer) {
      const heads = { idle: "/assets/rooty/cursor-wave-96.png", hover: "/assets/rooty/cursor-peek-96.png", down: "/assets/rooty/cursor-throw-96.png", run: "/assets/rooty/cursor-run-96.png" };
      Object.values(heads).forEach((src) => { const pre = new Image(); pre.src = src; });
      const cursor = document.createElement("div");
      cursor.className = "rooty-cursor";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML = `<i class="rc-dot"></i><span class="rc-head"><img src="${heads.idle}" alt=""></span>`;
      document.body.append(cursor);
      document.documentElement.classList.add("has-rooty-cursor");
      const dot = cursor.querySelector(".rc-dot"), head = cursor.querySelector(".rc-head"), face = head.querySelector("img");
      let px = -100, py = -100, hx = -100, hy = -100, frame = 0, state = "idle", lastMove = 0;
      const setFace = (next) => { if (state !== next) { state = next; face.src = heads[next]; } };
      const tick = () => {
        const lag = reducedMotion ? 1 : 0.2;
        hx += (px + 22 - hx) * lag; hy += (py + 22 - hy) * lag;
        head.style.transform = `translate3d(${hx}px, ${hy}px, 0) rotate(${Math.max(-18, Math.min(18, (px + 22 - hx) * 0.6))}deg)`;
        frame = Math.abs(px + 22 - hx) + Math.abs(py + 22 - hy) > 0.3 ? requestAnimationFrame(tick) : 0;
      };
      addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        px = event.clientX; py = event.clientY;
        dot.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        const native = event.target.closest("input:not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable]");
        cursor.classList.toggle("is-native", Boolean(native));
        cursor.classList.add("is-visible");
        const speed = Math.hypot(event.movementX || 0, event.movementY || 0);
        lastMove = performance.now();
        if (!cursor.classList.contains("is-down")) {
          setFace(event.target.closest("a, button, label, summary, [data-lightbox], [role=button]") ? "hover" : speed > 38 ? "run" : "idle");
        }
        if (!frame) frame = requestAnimationFrame(tick);
      }, { passive: true });
      setInterval(() => { if (state === "run" && performance.now() - lastMove > 260) setFace("idle"); }, 300);
      addEventListener("pointerdown", (event) => { if (event.pointerType === "mouse") { cursor.classList.add("is-down"); setFace("down"); } });
      addEventListener("pointerup", () => { cursor.classList.remove("is-down"); setTimeout(() => { if (!cursor.classList.contains("is-down")) setFace("idle"); }, 380); });
      document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
    }
    // Full-size viewer for the phone screenshots.
    const zoomables = document.querySelectorAll("[data-lightbox]");
    if (zoomables.length) {
      const viewer = document.createElement("dialog");
      viewer.className = "lightbox";
      viewer.innerHTML = `<button class="lightbox-close" type="button" aria-label="${labels.close}">×</button><figure><img alt=""><figcaption></figcaption></figure>`;
      document.body.append(viewer);
      const image = viewer.querySelector("img");
      zoomables.forEach((trigger) => trigger.addEventListener("click", () => {
        image.src = trigger.dataset.lightbox;
        image.alt = trigger.querySelector("img").alt;
        viewer.querySelector("figcaption").textContent = trigger.dataset.caption;
        viewer.showModal();
      }));
      viewer.addEventListener("click", (event) => {
        if (event.target === viewer || event.target.closest(".lightbox-close")) viewer.close();
      });
    }
    // Article topic filter (the full list is prerendered; this only hides cards).
    document.querySelectorAll(".blog-filter button").forEach((button, _, all) => button.addEventListener("click", () => {
      all.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      const key = button.dataset.filter;
      document.querySelectorAll(".blog-grid .blog-card").forEach((card) => { card.hidden = key !== "all" && card.dataset.category !== key; });
    }));
    const form = document.getElementById("demo-form");
    form?.addEventListener("submit", submitDemoForm);
    // Ask for an email only when the visitor chooses email as the contact method.
    form?.addEventListener("change", (event) => {
      if (event.target.name !== "contact") return;
      const reveal = form.querySelector(".email-reveal");
      reveal.hidden = event.target.value !== "Email";
      if (!reveal.hidden) form.elements.namedItem("email").focus();
      else setError("email", "");
    });
    form?.addEventListener("input", (event) => {
      if (event.target.getAttribute("aria-invalid") === "true") setError(event.target.name, "");
    });
  }
  // Generative "digital roots": branching glowing lines grow from the edges,
  // then sparks of light travel along them. Pauses when hidden or off-screen.
  function growRoots(canvas, reducedMotion) {
    const ctx = canvas.getContext("2d");
    const layer = document.createElement("canvas");
    const lctx = layer.getContext("2d");
    const hero = canvas.parentElement;
    const colors = ["110,240,181", "110,240,181", "255,207,122", "167,139,250", "92,200,255"];
    let width = 0, height = 0, branches = [], paths = [], sparks = [], frame = 0, visible = true, tickCount = 0;
    // Pre-rendered glow sprites: far cheaper than a new gradient per spark per frame.
    const sprites = {};
    colors.forEach((color) => {
      if (sprites[color]) return;
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 48;
      const sctx = sprite.getContext("2d");
      const glow = sctx.createRadialGradient(24, 24, 0, 24, 24, 24);
      glow.addColorStop(0, `rgba(${color},.95)`);
      glow.addColorStop(1, `rgba(${color},0)`);
      sctx.fillStyle = glow;
      sctx.fillRect(0, 0, 48, 48);
      sprites[color] = sprite;
    });
    const pointer = { x: -9999, y: -9999 };
    const makeBranch = (x, y, angle, size, generation) => ({
      x, y, angle, size, generation, life: 70 + Math.random() * 140, step: 0,
      color: generation === 0 ? colors[0] : colors[Math.floor(Math.random() * colors.length)],
      points: [[x, y]]
    });
    function reset() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      width = rect.width; height = rect.height;
      for (const c of [canvas, layer]) { c.width = Math.round(width * dpr); c.height = Math.round(height * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.lineCap = "round";
      branches = []; paths = []; sparks = [];
      const seeds = Math.max(3, Math.round(width / 240));
      for (let i = 0; i < seeds; i += 1) {
        branches.push(makeBranch((i + 0.5) / seeds * width + (Math.random() - 0.5) * 80, height + 4, -Math.PI / 2 + (Math.random() - 0.5) * 0.6, 2.6, 0));
      }
      for (let i = 0; i < 2; i += 1) branches.push(makeBranch(Math.random() * width, -4, Math.PI / 2 + (Math.random() - 0.5) * 0.7, 1.8, 0));
    }
    function grow() {
      for (let i = branches.length - 1; i >= 0; i -= 1) {
        const b = branches[i];
        b.angle += (Math.random() - 0.5) * 0.28;
        const nx = b.x + Math.cos(b.angle) * 2.4;
        const ny = b.y + Math.sin(b.angle) * 2.4;
        lctx.strokeStyle = `rgba(${b.color},${0.12 + b.size * 0.1})`;
        lctx.lineWidth = b.size;
        lctx.beginPath(); lctx.moveTo(b.x, b.y); lctx.lineTo(nx, ny); lctx.stroke();
        b.x = nx; b.y = ny; b.life -= 1; b.size *= 0.995; b.step += 1;
        if (b.step % 5 === 0) b.points.push([nx, ny]);
        if (Math.random() < 0.02 && b.generation < 5 && branches.length < 90) {
          branches.push(makeBranch(nx, ny, b.angle + (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6), b.size * 0.75, b.generation + 1));
        }
        if (b.life <= 0 || b.size < 0.4 || nx < -40 || nx > width + 40 || ny < -40 || ny > height + 40) {
          lctx.fillStyle = `rgba(${b.color},.85)`;
          lctx.beginPath(); lctx.arc(b.x, b.y, 1.6 + b.size, 0, Math.PI * 2); lctx.fill();
          if (b.points.length > 6) paths.push(b.points);
          branches.splice(i, 1);
        }
      }
    }
    function drawSparks() {
      if (paths.length && sparks.length < Math.min(18, paths.length * 2) && Math.random() < 0.25) {
        const path = paths[Math.floor(Math.random() * paths.length)];
        sparks.push({ path, t: 0, speed: 0.15 + Math.random() * 0.35, color: colors[Math.floor(Math.random() * colors.length)] });
      }
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.t += s.speed;
        const index = Math.floor(s.t);
        if (index >= s.path.length - 1) { sparks.splice(i, 1); continue; }
        const [x1, y1] = s.path[index];
        const [x2, y2] = s.path[index + 1];
        const f = s.t - index;
        const x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
        const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 160);
        const radius = 7 + near * 10;
        ctx.drawImage(sprites[s.color], x - radius, y - radius, radius * 2, radius * 2);
      }
    }
    function loop() {
      frame = 0;
      if (!visible) return;
      tickCount += 1;
      // Once the roots have finished growing, 30fps is plenty for the drifting sparks.
      if (!branches.length && tickCount % 2) { frame = requestAnimationFrame(loop); return; }
      if (branches.length) { grow(); grow(); }
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(layer, 0, 0, width, height);
      drawSparks();
      frame = requestAnimationFrame(loop);
    }
    const start = () => { if (!frame && !reducedMotion) frame = requestAnimationFrame(loop); };
    reset();
    if (reducedMotion) {
      let guard = 0;
      while (branches.length && guard < 2000) { grow(); guard += 1; }
      ctx.drawImage(layer, 0, 0, width, height);
      return;
    }
    start();
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; if (visible) start(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => { visible = !document.hidden; if (visible) start(); });
    let lastWidth = innerWidth, resizeTimer = 0;
    addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { if (Math.abs(innerWidth - lastWidth) > 40) { lastWidth = innerWidth; reset(); start(); } }, 220);
    });
    hero.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
    });
    hero.addEventListener("pointerleave", () => { pointer.x = -9999; pointer.y = -9999; });
    // Tap or click empty hero space to plant new roots.
    hero.addEventListener("pointerdown", (event) => {
      if (event.target.closest("a, button, figure")) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      for (let i = 0; i < 5; i += 1) branches.push(makeBranch(x, y, (Math.PI * 2 * i) / 5 + Math.random() * 0.5, 1.8, 1));
      start();
    });
  }
  function setError(name, message) {
    const target = document.getElementById(`${name}-error`);
    if (target) target.textContent = message;
    const fieldEl = document.getElementById(name);
    if (fieldEl) fieldEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
  async function submitDemoForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const status = document.getElementById("form-status");
    const button = form.querySelector(".submit-button");
    const idleLabel = button.querySelector(".submit-label").textContent;
    const value = (name) => String(form.elements.namedItem(name)?.value || "").trim();
    const contact = form.querySelector('input[name="contact"]:checked')?.value || form.dataset.contact || "WhatsApp";
    for (const name of ["name", "phone", "email", "consent"]) setError(name, "");
    status.textContent = "";
    status.className = "form-status";
    let valid = true;
    if (!value("name")) { setError("name", labels.fieldRequired); valid = false; }
    if (!value("phone")) { setError("phone", labels.fieldRequired); valid = false; }
    else if ((value("phone").match(/\d/g) || []).length < 7 || !/^[+\d\s()-]+$/.test(value("phone"))) { setError("phone", formText.invalidPhone); valid = false; }
    if (contact === "Email" && !value("email")) { setError("email", formText.emailNeeded); valid = false; }
    else if (value("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) { setError("email", labels.invalidEmail); valid = false; }
    if (!form.elements.namedItem("consent").checked) { setError("consent", labels.consentRequired); valid = false; }
    if (!valid) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const payload = {
      fullName: value("name"),
      company: value("company"),
      email: contact === "Email" ? value("email") : "",
      phone: value("phone"),
      country: "",
      industry: "",
      companySize: "",
      modules: [...form.querySelectorAll('input[name="interests"]:checked')].map((input) => input.value),
      services: [],
      currentSystem: "",
      challenge: value("message"),
      contactPreference: contact,
      preferredLanguage: rtl ? "Arabic" : "English",
      notes: sourceNotes(form.dataset.formName || "Demo page"),
      privacyConsent: true
    };
    const payloadSignature = JSON.stringify(payload);
    if (!form.dataset.idempotencyKey || form.dataset.payloadSignature !== payloadSignature) {
      form.dataset.idempotencyKey = crypto.randomUUID();
      form.dataset.payloadSignature = payloadSignature;
    }
    button.disabled = true;
    button.classList.add("is-loading");
    button.querySelector(".submit-label").textContent = labels.sending;
    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Idempotency-Key": form.dataset.idempotencyKey
        },
        body: JSON.stringify({ ...payload, website: value("website") }),
        signal: AbortSignal.timeout(15000)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.error || "Submission failed");
      status.className = "form-status is-success";
      track("Lead");
      status.innerHTML = `${rooty("throw", "rooty-success")}<strong>${esc(labels.successTitle)}</strong> ${esc(labels.successBody)}${result.reference ? `<span class="submission-id">${rtl ? "رقم الطلب" : "Reference"}: ${esc(result.reference)}</span>` : ""}`;
      form.reset();
      const emailField = form.querySelector(".email-reveal");
      if (emailField) emailField.hidden = true;
      const box = button.getBoundingClientRect();
      burst(box.left + box.width / 2, box.top, 30);
      sound.play("party");
      delete form.dataset.idempotencyKey;
      delete form.dataset.payloadSignature;
      status.focus?.();
    } catch {
      status.className = "form-status is-error";
      status.textContent = `${labels.errorTitle} ${labels.errorBody}`;
    } finally {
      button.disabled = false;
      button.classList.remove("is-loading");
      button.querySelector(".submit-label").textContent = idleLabel;
    }
  }
  function render() {
    let content;
    let title;
    let description;
    if (unprefixed && pathParts.length) {
      isNotFound = true; content = notFound(); title = labels.noPage; description = rtl ? "الصفحة غير موجودة." : "Page not found.";
    } else if (!currentSuffix) {
      content = homePage(); title = labels.homeTitle; description = labels.homeLead;
    } else if (currentSuffix === "erpnext-modules") {
      content = modulesIndex(); title = labels.modulesTitle; description = labels.modulesIntro;
    } else if (currentSuffix === "services") {
      content = servicesIndex(); title = labels.servicesTitle; description = labels.servicesIntro;
    } else if (currentSuffix === "request-demo") {
      content = demoPage(); title = labels.demoPageTitle; description = labels.demoPageIntro;
    } else if (currentSuffix === "trade-erp") {
      content = tradePage(); title = rtl ? "نظام ERP للتوزيع والجملة" : "Distribution and wholesale ERP";
      description = rtl ? "نظام ERP لشركات التوزيع وتجار الجملة والمحلات والمستوردين: تابع ديون العملاء، واعرف الراكد والنواقص، واربط الفروع والمخازن، واضبط الأسعار والخصومات." : "ERP for distributors, wholesalers, shops and importers: follow customer debt, spot dead stock, connect branches and control prices and discounts.";
    } else if (currentSuffix === "blog") {
      content = blogIndex(); title = rtl ? "مقالات" : "Articles";
      description = rtl ? "مقالات عملية لأصحاب الشركات والمصانع عن أنظمة ERP وحساب التكلفة والمخزون والمبيعات." : "Practical articles for business and factory owners on ERP systems, costing, stock and sales.";
    } else if (route[0] === "blog" && route.length === 2 && langArticles.some((item) => item.slug === slug)) {
      const item = langArticles.find((entry) => entry.slug === slug);
      content = articlePage(item); title = choose(item.title);
      description = choose(item.summary).slice(0, 160);
    } else if (currentSuffix === "factory-erp") {
      content = factoryPage(); title = rtl ? "نظام ERP للمصانع" : "Factory ERP";
      description = rtl ? "نظام ERP للمصانع في مصر: احسب تكلفة كل منتج، واضبط الجرد والخامات، وسجّل الهالك، وتابع الإنتاج من الموبايل بدل Excel والورق." : "Factory ERP in Egypt: calculate each product's cost, control stock and materials, record scrap and follow production from your phone instead of Excel and paper.";
    } else if (currentSuffix === "rooty") {
      content = rootyPage(); title = rtl ? "روتي: وكيل ذكاء اصطناعي داخل ERPNext" : "Rooty: an AI agent inside ERPNext";
      description = rtl ? "روتي بوت ووكيل ذكاء اصطناعي داخل ERPNext: يرد من بيانات شركتك، ويجهّز المسودات بموافقتك، ويقترح القرارات ببحوث العمليات (OR)." : "Rooty is a chatbot and AI agent inside ERPNext. It answers from your data, prepares drafts for your approval and suggests decisions using operations research (OR).";
    } else if (currentSuffix === "about") {
      content = aboutPage(); title = labels.navAbout;
      description = rtl ? "تعرّف على مؤسس Digital Roots Solutions: خبرة ERP منذ 2019 في الصناعات المختلفة، والتوزيع والجملة ونقاط البيع والخدمات." : "Meet the founder of Digital Roots Solutions: ERP experience since 2019 in manufacturing industries, distribution, wholesale, point of sale and services.";
    } else if (currentSuffix === "privacy") {
      content = privacyPage(); title = labels.privacyTitle; description = labels.privacyIntro;
    } else if (module) {
      content = renderModule(module); title = choose(module.title); description = choose(module.intro);
    } else if (service) {
      content = renderService(service); title = choose(service.title); description = choose(service.intro);
    } else {
      isNotFound = true; content = notFound(); title = labels.noPage; description = rtl ? "الصفحة غير موجودة." : "Page not found.";
    }
    // Pages arrive prerendered (tools/prerender.mjs). Keep that markup instead of rebuilding it,
    // so nothing is painted twice, and update only what depends on this visitor.
    const app = document.getElementById("app");
    if (app.dataset.prerendered !== `${lang}/${currentSuffix}`) {
      app.innerHTML = `${header()}${content}${footer()}`;
    } else {
      const themeLabel = document.documentElement.dataset.theme === "dark" ? labels.themeLight : labels.themeDark;
      app.querySelector(".theme-toggle")?.setAttribute("aria-label", themeLabel);
      app.querySelector(".theme-toggle")?.setAttribute("title", themeLabel);
      app.querySelector(".sound-toggle")?.setAttribute("aria-pressed", String(sound.on));
      const year = app.querySelector(".footer-bottom span");
      if (year) year.textContent = `© ${new Date().getFullYear()} ${data.brand}`;
    }
    document.querySelector(".skip-link").textContent = rtl ? "تخطي إلى المحتوى" : "Skip to content";
    updateMeta((!isNotFound && choose(searchTitles[currentSuffix])) || title, description);
    // tools/prerender.mjs runs render() in Node to write static HTML; it skips the DOM wiring.
    if (!window.__PRERENDER__) enhance();
  }
  render();
})();
