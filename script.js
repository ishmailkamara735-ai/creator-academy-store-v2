
/* =========================================================
   DigiWarmi — script.js
   Everything Digital. One Place.
   Vanilla JS, no libraries, no backend, no payment processing.
   Orders are REQUESTS sent by WhatsApp and confirmed by hand.
   ========================================================= */
"use strict";

/* ---------------------------------------------------------
   1. SETTINGS
   --------------------------------------------------------- */
const CONFIG = {
  storeName: "DigiWarmi",
  tagline: "Everything Digital. One Place.",
  whatsappNumber: "23273334510",
  email: "ishmailkamara735@gmail.com",
  currency: "SLE",
};

/* ---------------------------------------------------------
   2. CATEGORIES
   --------------------------------------------------------- */
const CATEGORIES = [
  {
    slug: "ebooks-pdf-guides",
    name: "E-books & PDF guides",
    icon: "book",
    blurb: "Practical guides you can read on any phone or computer."
  },
  {
    slug: "content-creation",
    name: "Content creation resources",
    icon: "spark",
    blurb: "Tools and ideas to help you plan and make better content."
  },
  {
    slug: "canva-templates",
    name: "Canva templates",
    icon: "layout",
    blurb: "Ready-to-edit designs for posts, covers and more."
  },
  {
    slug: "social-media",
    name: "Social media resources",
    icon: "share",
    blurb: "Resources to help you grow and manage your pages."
  },
  {
    slug: "video-editing",
    name: "Video editing resources",
    icon: "film",
    blurb: "Resources for people learning to edit videos."
  },
];

/* ---------------------------------------------------------
   3. PRODUCTS
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    slug: "content-creator-starter-kit",
    name: "The Content Creator Starter Kit",
    category: "ebooks-pdf-guides",
    format: "PDF",
    price: 20,
    currency: "SLE",
    short: "A practical guide for people learning content creation and developing their creative skills.",
    description: [
      "A practical guide for people learning content creation and developing their creative skills.",
    ],
    previewImages: [],
  },
  {
    slug: "30-day-content-planner",
    name: "30-Day Content Planner",
    category: "content-creation",
    format: "PDF",
    price: 25,
    currency: "SLE",
    short: "A 30-day workbook with daily content ideas, a calendar, worksheets and trackers for beginner creators and small businesses.",
    description: [
      "A 30-day workbook with daily content ideas, a calendar, worksheets and trackers for beginner creators and small businesses.",
    ],
    previewImages: [],
  },
  {
    slug: "how-to-build-a-website-course",
    name: "How to Build a Website: Complete Beginner's Course",
    category: "ebooks-pdf-guides",
    format: "PDF",
    price: 50,
    currency: "SLE",
    short: "A step-by-step beginner course in 13 modules: learn HTML, CSS and JavaScript, build a mobile-friendly website and publish it free with GitHub Pages.",
    description: [
      "A step-by-step beginner course in 13 modules: learn HTML, CSS and JavaScript, build a mobile-friendly website and publish it free with GitHub Pages.",
      "Covers how websites work, domains and hosting, planning and design, images, buttons, links and navigation, managing and updating your site, common mistakes and fixes, and how to use website skills to earn from your work. Every module has objectives, examples, exercises, revision notes and a mini assignment, plus a final project, cheat sheets, an answer key and a certificate page. Works on a phone or a computer. No income is promised; results depend on your practice.",
    ],
    previewImages: [
      "previews/website-course/cover.jpg",
      "previews/website-course/contents.jpg",
      "previews/website-course/sample-lesson.jpg",
    ],
  },
  {
    slug: "canva-mastery",
    name: "Canva Mastery \u2013 Creator Academy",
    category: "ebooks-pdf-guides",
    format: "EPUB",
    price: 60,
    currency: "SLE",
    downloadUrl: "downloads/canva-mastery-creator-academy.epub",
    downloadName: "Canva Mastery - Creator Academy.epub",
    mockup: "previews/canva-mastery/mockup.jpg",
    short: "The Complete Beginner-to-Advanced Guide to Canva: design basics, flyers, logos, social media, YouTube thumbnails, presentations, digital products and how to start a design business.",
    description: [
      "CANVA MASTERY \u2013 The Complete Beginner-to-Advanced Guide to Canva.",
      "A complete e-book for beginners, students, content creators, entrepreneurs and freelancers. 12 chapters with step-by-step lessons for phone and computer, examples, common mistakes, exercises and summaries, plus a glossary and a final project to build a full brand identity. It explains which Canva features are free and which need Canva Pro. An independent guide, not affiliated with Canva. No income is promised; results depend on your practice.",
    ],
    learn: [
      "How Canva works and how to find your way around on a phone or a computer",
      "Graphic design basics: hierarchy, contrast, alignment, colour and fonts",
      "How to design professional flyers and posters, ready to share or print",
      "How to create a logo and a simple brand identity",
      "Social media graphics, carousels and story templates",
      "YouTube thumbnails and channel banners that get noticed",
      "Presentations, documents, worksheets and CVs",
      "How to make and package digital products with Canva",
      "Canva AI tools and advanced features, and what is free or Pro",
      "How to start a design business step by step",
    ],
    benefits: [
      "Written for complete beginners, with no design experience needed",
      "Instructions for both phones and computers",
      "Exercises, quizzes and a final brand project to practise",
      "Free and Pro features clearly marked",
      "Glossary and quick-reference pages",
      "Reads on Android, iPhone, tablets and computers",
    ],
    previewImages: [
      "previews/canva-mastery/cover.jpg",
      "previews/canva-mastery/contents.jpg",
      "previews/canva-mastery/sample-lesson.jpg",
    ],
  },
];

/* ---------------------------------------------------------
   4. SMALL HELPERS
   --------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function h(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => (
    {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]
  ));
}

const ICONS = {
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M20 18v3H6.5"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

function formatPrice(p) {
  return `${p.currency} ${p.price.toFixed(2)}`;
}

function priceLabel(p) {
  return p.downloadUrl ? "Instant download" : formatPrice(p);
}

function downloadLink(p, cls, label) {
  return `<a class="btn ${cls}" href="${h(p.downloadUrl)}" download="${h(p.downloadName || "")}" type="application/epub+zip" rel="noopener">${label}</a>`;
}

function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

function getProduct(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

function countIn(slug) {
  return PRODUCTS.filter((p) => p.category === slug).length;
}

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const GENERAL_MESSAGE = `Hello ${CONFIG.storeName}, I have a question.`;

let toastTimer;

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Message copied");
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let ok = false;

    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }

    area.remove();
    toast(ok ? "Message copied" : "Could not copy. Please select the text and copy it.");
  }
}

/* ---------------------------------------------------------
   5. REUSABLE PIECES
   --------------------------------------------------------- */
function cover(p, size = "") {
  return `
    <div class="cover ${size}" role="img" aria-label="Cover of ${h(p.name)}">
      <span class="cover-tag">${h(p.format)}</span>
      <span class="cover-brand">DIGIWARMI</span>
      <strong class="cover-title">${h(p.name)}</strong>
      <span class="cover-line"></span>
    </div>`;
}

function productCard(p) {
  const cat = getCategory(p.category);

  return `
    <article class="product-card">
      <a class="thumb" href="#product-${h(p.slug)}" aria-label="View ${h(p.name)}">${cover(p)}</a>
      <div class="product-body">
        <div class="badges">
          <span class="badge badge-solid">${h(p.format)}</span>
          <span class="badge">${h(cat ? cat.name : "")}</span>
        </div>
        <h3><a href="#product-${h(p.slug)}">${h(p.name)}</a></h3>
        <p>${h(p.short)}</p>
        <span class="price">${h(priceLabel(p))}</span>
        <div class="card-actions">
          <a class="btn btn-ghost btn-small" href="#product-${h(p.slug)}">Details</a>
          ${p.downloadUrl ? downloadLink(p, "btn-small", "Download") : `<button class="btn btn-small" type="button" data-order="${h(p.slug)}">Order</button>`}
        </div>
      </div>
    </article>`;
}

function emptyState({ title, text, showAsk = true }) {
  return `
    <div class="empty">
      ${icon("box")}
      <h3>${h(title)}</h3>
      <p>${h(text)}</p>
      <a class="btn btn-ghost" href="#shop">View all products</a>
      ${showAsk ? `<a class="btn btn-wa" href="${h(waLink("Hello " + CONFIG.storeName + ", I'm looking for a product that isn't listed yet."))}" target="_blank" rel="noopener">Ask on WhatsApp</a>` : ""}
    </div>`;
}

/* ---------------------------------------------------------
   6. PAGES
   --------------------------------------------------------- */
const app = $("#main");
const shopState = { q: "" };

function pageHome() {
  const featured = PRODUCTS.slice(0, 3);

  app.innerHTML = `
    <section class="hero">
      <div class="container hero-inner">
        <div>
          <span class="eyebrow">Everything Digital. One Place.</span>
          <h1>Discover, learn and grow with <span>DigiWarmi</span></h1>
          <p class="lead">Explore digital products, PDF guides, e-books, templates and creative resources. Shop from Sierra Leone or anywhere in the world.</p>
          <div class="hero-actions">
            <a class="btn btn-light" href="#shop">Browse the shop</a>
            <a class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,.35)" href="#order-instructions">How to order</a>
          </div>
          <form class="hero-search" id="heroSearch" role="search">
            <label class="sr-only" for="heroQ">Search products</label>
            <input id="heroQ" type="search" placeholder="Search digital products..." autocomplete="off">
            <button class="btn" type="submit">Search</button>
          </form>
        </div>
        <div class="hero-visual">${cover(PRODUCTS[0], "large")}</div>
      </div>
    </section>

    <div class="container">
      <div class="trust">
        <div class="trust-item">${icon("shield")}<div><h3>Orders confirmed personally</h3><p>No automatic charges. We confirm every order with you first.</p></div></div>
        <div class="trust-item">${icon("lock")}<div><h3>Private delivery</h3><p>Your file is sent to you directly after payment is confirmed.</p></div></div>
        <div class="trust-item">${icon("globe")}<div><h3>Local and international</h3><p>Customers in Sierra Leone and worldwide are welcome.</p></div></div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Shop by category</h2>
          <p>Find the right resource for what you are working on.</p>
        </div>
        <div class="cat-grid">${CATEGORIES.map(categoryCard).join("")}</div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>Featured products</h2>
          <p>Discover useful digital resources to help you learn and grow.</p>
        </div>
        <div class="grid">${featured.map(productCard).join("")}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head center">
          <h2>How ordering works</h2>
          <p>Simple, personal and safe. No payment is taken on this website.</p>
        </div>
        ${stepsHTML()}
        <p class="center" style="margin-top:1.5rem"><a class="btn btn-ghost" href="#order-instructions">Read the full order instructions</a></p>
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="cta-band">
          <h2>Have a question before you order?</h2>
          <p>Message us on WhatsApp and we will gladly help.</p>
          <div class="hero-actions">
            <a class="btn btn-wa" data-wa-general href="#contact" target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a class="btn btn-light" href="#contact">Contact us</a>
          </div>
        </div>
      </div>
    </section>`;

  $("#heroSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    shopState.q = $("#heroQ").value.trim();
    location.hash = "#shop";
  });
}

function categoryCard(c) {
  const n = countIn(c.slug);

  return `
    <a class="cat-card" href="#category-${h(c.slug)}">
      <span class="cat-icon">${icon(c.icon)}</span>
      <h3>${h(c.name)}</h3>
      <p>${h(c.blurb)}</p>
      <span class="cat-count">${n ? n + (n === 1 ? " product" : " products") : "Coming soon"}</span>
    </a>`;
}

function stepsHTML() {
  return `
    <ol class="steps cols-4" style="list-style:none;padding:0;margin:0">
      <li class="step"><div><h3>Choose a product</h3><p>Browse the shop and open the product you want.</p></div></li>
      <li class="step"><div><h3>Send an order request</h3><p>Tap the order button. WhatsApp opens with your request ready to send.</p></div></li>
      <li class="step"><div><h3>We confirm and share payment details</h3><p>We reply personally to confirm availability and explain how to pay.</p></div></li>
      <li class="step"><div><h3>Receive your product</h3><p>After we verify your payment, we send your file to you privately.</p></div></li>
    </ol>`;
}

function pageShop(catSlug = "") {
  const cat = getCategory(catSlug);
  const title = cat ? cat.name : "Shop";
  const sub = cat ? cat.blurb : "Browse all digital products from DigiWarmi.";

  app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Home</a> / <a href="#shop">Shop</a>${cat ? " / " + h(cat.name) : ""}</nav>
        <h1 id="pageTitle">${h(title)}</h1>
        <p>${h(sub)}</p>
      </div>
    </section>
    <section class="section" style="padding-top:2rem">
      <div class="container">
        <div class="toolbar">
          <div class="search-box">
            ${icon("search")}
            <label class="sr-only" for="shopSearch">Search products</label>
            <input id="shopSearch" type="search" placeholder="Search products..." autocomplete="off" value="${h(shopState.q)}">
          </div>
          <div class="chips" role="navigation" aria-label="Filter by category">
            <a class="chip ${cat ? "" : "active"}" href="#shop" ${cat ? "" : 'aria-current="true"'}>All</a>
            ${CATEGORIES.map((c) => `<a class="chip ${c.slug === catSlug ? "active" : ""}" href="#category-${h(c.slug)}" ${c.slug === catSlug ? 'aria-current="true"' : ""}>${h(c.name)}</a>`).join("")}
          </div>
        </div>
        <p class="result-count" id="resultCount" aria-live="polite"></p>
        <div id="productArea"></div>
      </div>
    </section>`;

  const input = $("#shopSearch");
  const area = $("#productArea");
  const count = $("#resultCount");

  function update() {
    const q = shopState.q.toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (catSlug && p.category !== catSlug) return false;
      if (!q) return true;

      const c = getCategory(p.category);

      return [p.name, p.short, p.format, c ? c.name : ""]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    count.textContent = `${list.length} ${list.length === 1 ? "product" : "products"}${shopState.q ? ` matching "${shopState.q}"` : ""}`;

    if (list.length) {
      area.innerHTML = `<div class="grid">${list.map(productCard).join("")}</div>`;
    } else if (shopState.q) {
      area.innerHTML = emptyState({
        title: "No products found",
        text: "Try a different word, or browse all products.",
        showAsk: true
      });
    } else {
      area.innerHTML = emptyState({
        title: "New products coming soon",
        text: "This category has no products yet. Message us on WhatsApp to ask what is coming next."
      });
    }
  }

  input.addEventListener("input", () => {
    shopState.q = input.value.trim();
    update();
  });

  update();
}

function pageCategories() {
  app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Home</a> / Categories</nav>
        <h1 id="pageTitle">Product categories</h1>
        <p>Choose a category to see what is available.</p>
      </div>
    </section>
    <section class="section">
      <div class="container"><div class="cat-grid">${CATEGORIES.map(categoryCard).join("")}</div></div>
    </section>`;
}

function pageProduct(slug) {
  const p = getProduct(slug);
  if (!p) return pageNotFound();

  const cat = getCategory(p.category);

  const previews = p.previewImages && p.previewImages.length
    ? p.previewImages.map((src, i) => `<div class="preview-item"><div class="preview-page"><img src="${h(src)}" alt="Sample page ${i + 1} of ${h(p.name)}" loading="lazy"></div></div>`).join("")
    : `<div class="preview-item"><div class="preview-page" style="padding:0;background:none;border:0;box-shadow:none">${cover(p)}</div></div>
       <div class="preview-item"><div class="preview-page">
         <div class="skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
         ${icon("book")}
         <strong>Sample pages coming soon</strong>
         <a class="btn btn-ghost btn-small" href="${h(waLink(`Hello ${CONFIG.storeName}, could I see a sample of "${p.name}" before I order?`))}" target="_blank" rel="noopener">Ask for a sample</a>
       </div></div>`;

  app.innerHTML = `
    <div class="container" style="padding-top:1.25rem">
      <nav class="breadcrumb on-light" aria-label="Breadcrumb"><a href="#home">Home</a> / <a href="#shop">Shop</a>${cat ? ` / <a href="#category-${h(cat.slug)}">${h(cat.name)}</a>` : ""} / ${h(p.name)}</nav>
      <div class="detail">
        <div class="detail-media">${p.mockup ? `<img class="detail-mockup" src="${h(p.mockup)}" alt="Mockup of the ${h(p.name)} e-book on a phone and as a book cover" width="1200" height="1200">` : cover(p, "large")}</div>
        <div class="detail-info">
          <div class="badges">
            <span class="badge badge-solid">${h(p.format)}</span>
            ${cat ? `<a class="badge" href="#category-${h(cat.slug)}" style="text-decoration:none">${h(cat.name)}</a>` : ""}
          </div>
          <h1 id="pageTitle">${h(p.name)}</h1>
          <span class="price">${h(priceLabel(p))}</span>
          ${p.description.map((d) => `<p>${h(d)}</p>`).join("")}
          ${p.downloadUrl ? `
          <div class="detail-actions detail-actions-download">
            ${downloadLink(p, "btn-download", "&#8681; Download the EPUB e-book")}
            <a class="btn btn-wa" href="${h(waLink(`Hello ${CONFIG.storeName}, I have a question about "${p.name}".`))}" target="_blank" rel="noopener">Ask a question</a>
          </div>
          <div class="notice">${icon("info")}<p><strong>How to open it.</strong> Tap Download. On iPhone and iPad, choose Books (Apple Books) when asked, or open the file from Files. On Android, open it with Google Play Books, ReadEra or any EPUB reader. On a computer, use a reader such as Calibre, Thorium, or the Books app on Mac. If it does not open, message us on WhatsApp.</p></div>` : `
          <div class="detail-actions">
            <button class="btn" type="button" data-order="${h(p.slug)}">Request this order</button>
            <a class="btn btn-wa" href="${h(waLink(`Hello ${CONFIG.storeName}, I have a question about "${p.name}".`))}" target="_blank" rel="noopener">Ask a question</a>
          </div>
          <div class="notice">${icon("info")}<p><strong>This is an order request, not an instant download.</strong> We confirm your order personally, share payment details, and send your file privately once payment is verified.</p></div>`}
          <dl class="spec">
            <div><dt>Format</dt><dd>${h(p.format)}</dd></div>
            <div><dt>Type</dt><dd>Digital product</dd></div>
            <div><dt>Delivery</dt><dd>${p.downloadUrl ? "Instant download from this page" : "Private, after payment is confirmed"}</dd></div>
            <div><dt>Available to</dt><dd>Sierra Leone and worldwide</dd></div>
          </dl>
        </div>
      </div>
    </div>

    ${p.learn && p.learn.length ? `
    <section class="section" aria-labelledby="learnHeading">
      <div class="container">
        <div class="learn-grid">
          <div>
            <h2 id="learnHeading">What you will learn</h2>
            <ul class="tick-list">${p.learn.map((x) => `<li>${h(x)}</li>`).join("")}</ul>
          </div>
          <div class="benefit-box">
            <h2>Key benefits</h2>
            <ul class="tick-list">${(p.benefits || []).map((x) => `<li>${h(x)}</li>`).join("")}</ul>
            ${p.downloadUrl ? downloadLink(p, "btn-download", "&#8681; Download the EPUB e-book") : ""}
          </div>
        </div>
      </div>
    </section>` : ""}

    <section class="section section-alt" aria-labelledby="previewHeading">
      <div class="container">
        <div class="section-head">
          <h2 id="previewHeading">Product preview</h2>
          <p>${p.downloadUrl ? "A look at what you are getting." : "A look at what you are getting before you order."}</p>
        </div>
        <div class="preview-row" id="previewRow" tabindex="0" aria-label="Product preview. Scroll sideways to see more.">${previews}</div>
        <div class="preview-nav">
          <button class="icon-btn" type="button" id="prevBtn" aria-label="Previous preview">&lsaquo;</button>
          <button class="icon-btn" type="button" id="nextBtn" aria-label="Next preview">&rsaquo;</button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head"><h2>How to order</h2></div>
        ${stepsHTML()}
      </div>
    </section>`;

  const row = $("#previewRow");

  const scrollBy = (dir) =>
    row.scrollBy({
      left: dir * (row.clientWidth * 0.8),
      behavior: "smooth"
    });

  $("#prevBtn").addEventListener("click", () => scrollBy(-1));
  $("#nextBtn").addEventListener("click", () => scrollBy(1));

  row.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollBy(1);
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollBy(-1);
    }
  });
}

function pageAbout() {
  app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Home</a> / About us</nav>
        <h1 id="pageTitle">About DigiWarmi</h1>
        <p>${h(CONFIG.tagline)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div class="prose">
          <h2>Who we are</h2>
          <p>DigiWarmi is an online marketplace for digital products, e-books, PDF guides, templates and creative resources.</p>
          <p>We aim to make useful digital resources accessible to customers in Sierra Leone and around the world.</p>
          <p>Our goal is to provide practical, clear and useful products that people can access on their phones or computers.</p>
          <p>We handle every order personally. You can ask questions before buying, and we confirm each order ourselves.</p>
        </div>

        <div class="card">
          <h3>What you can expect</h3>
          <ul class="contact-list">
            <li>${icon("book")}<div><strong>Digital products</strong><span>E-books, PDF guides and useful resources.</span></div></li>
            <li>${icon("chat")}<div><strong>Personal service</strong><span>Questions answered directly on WhatsApp.</span></div></li>
            <li>${icon("shield")}<div><strong>Safe ordering</strong><span>No payments are taken on this website.</span></div></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head center"><h2>Our approach</h2></div>
        <div class="values">
          <div class="card"><h3>Clear</h3><p class="muted">Simple language and straightforward steps.</p></div>
          <div class="card"><h3>Useful</h3><p class="muted">Resources designed to help people learn and grow.</p></div>
          <div class="card"><h3>Honest</h3><p class="muted">Clear prices and personal confirmation for every order.</p></div>
        </div>
        <p class="center" style="margin-top:2rem"><a class="btn" href="#shop">Browse the shop</a></p>
      </div>
    </section>`;
}

function pageContact() {
  app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Home</a> / Contact us</nav>
        <h1 id="pageTitle">Contact us</h1>
        <p>Questions about a product or an order? Contact DigiWarmi.</p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div class="card">
          <h3>Get in touch</h3>
          <ul class="contact-list">
            <li>${icon("chat")}<div><strong>WhatsApp</strong><a data-wa-general href="#contact" target="_blank" rel="noopener">Start a chat</a></div></li>
            <li>${icon("mail")}<div><strong>Email</strong><span>${h(CONFIG.email)}</span></div></li>
            <li>${icon("globe")}<div><strong>Serving</strong><span>Sierra Leone and customers worldwide</span></div></li>
          </ul>
          <p class="muted small" style="margin-top:1.25rem">WhatsApp is the fastest way to reach us and place an order request.</p>
        </div>

        <form class="card" id="contactForm" novalidate>
          <h3>Send a message on WhatsApp</h3>
          <label class="field"><span>Your name <em>(required)</em></span><input type="text" id="cName" autocomplete="name" required></label>
          <label class="field"><span>Your message <em>(required)</em></span><textarea id="cMsg" rows="4" required></textarea></label>
          <p class="field-error" id="cError" role="alert" hidden>Please add your name and a message.</p>
          <a class="btn btn-wa btn-block" id="cSend" href="#contact" target="_blank" rel="noopener">Open WhatsApp</a>
          <p class="muted small" style="margin:.75rem 0 0">This form does not store anything. It only prepares a WhatsApp message for you to send.</p>
        </form>
      </div>
    </section>`;

  const name = $("#cName");
  const msg = $("#cMsg");
  const send = $("#cSend");
  const err = $("#cError");

  function build() {
    const text = `Hello ${CONFIG.storeName}, my name is ${name.value.trim() || "[name]"}.\n\n${msg.value.trim()}`;
    send.href = waLink(text);
  }

  [name, msg].forEach((el) => el.addEventListener("input", () => {
    build();
    err.hidden = true;
  }));

  send.addEventListener("click", (e) => {
    if (!name.value.trim() || !msg.value.trim()) {
      e.preventDefault();
      err.hidden = false;
      (name.value.trim() ? msg : name).focus();
    }
  });

  build();
}

function pageOrderInstructions() {
  const faqs = [
    ["Do I pay on this website?", "No. This website never takes payment. After you send an order request, we reply personally and explain how to pay."],
    ["When is my order confirmed?", "Only when you receive a confirmation message from us. Sending a request does not guarantee an order until we confirm it."],
    ["How do I receive my product?", "After we verify your payment, we send your file to you privately. Files are never posted publicly on this website."],
    ["Can I order from outside Sierra Leone?", "Yes. We serve customers in Sierra Leone and internationally. Tell us your country in your request and we will explain the payment options available to you."],
    ["I have a question before ordering.", "Message us on WhatsApp. We are happy to answer before you decide."],
  ];

  app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Home</a> / Order instructions</nav>
        <h1 id="pageTitle">Order instructions</h1>
        <p>Follow these steps to request your product.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${stepsHTML()}
        <div class="notice" style="margin-top:1.5rem">${icon("shield")}<p><strong>Stay safe.</strong> Only follow payment instructions that come from our official WhatsApp number or contact details shown on this website. We will never ask for your passwords.</p></div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container prose">
        <h2>Common questions</h2>
        ${faqs.map(([q, a]) => `<details class="faq"><summary>${h(q)}</summary><p>${h(a)}</p></details>`).join("")}
      </div>
    </section>

    <section class="section">
      <div class="container center">
        <a class="btn" href="#shop">Start shopping</a>
        <a class="btn btn-wa" data-wa-general href="#contact" target="_blank" rel="noopener" style="margin-left:.5rem">Ask on WhatsApp</a>
      </div>
    </section>`;
}

function pageNotFound() {
  app.innerHTML = `
    <section class="section">
      <div class="container">
        ${emptyState({
          title: "Page not found",
          text: "That page or product does not exist. Try the shop instead.",
          showAsk: false
        })}
      </div>
    </section>`;

  document.title = `Page not found | ${CONFIG.storeName}`;
}

/* ---------------------------------------------------------
   7. ROUTER
   --------------------------------------------------------- */
function route() {
  const hash = location.hash.replace(/^#/, "") || "home";

  let active = "home";
  let title = "";

  if (hash === "home") {
    pageHome();
  }
  else if (hash === "shop") {
    pageShop("");
    active = "shop";
    title = "Shop";
  }
  else if (hash === "categories") {
    pageCategories();
    active = "categories";
    title = "Categories";
  }
  else if (hash.startsWith("category-")) {
    const slug = hash.slice("category-".length);
    const cat = getCategory(slug);

    if (cat) {
      pageShop(slug);
      active = "categories";
      title = cat.name;
    } else {
      pageNotFound();
    }
  }
  else if (hash.startsWith("product-")) {
    const p = getProduct(hash.slice("product-".length));

    if (p) {
      pageProduct(p.slug);
      active = "shop";
      title = p.name;
    } else {
      pageNotFound();
    }
  }
  else if (hash === "about") {
    pageAbout();
    active = "about";
    title = "About us";
  }
  else if (hash === "contact") {
    pageContact();
    active = "contact";
    title = "Contact us";
  }
  else if (hash === "order-instructions") {
    pageOrderInstructions();
    active = "order-instructions";
    title = "Order instructions";
  }
  else {
    pageNotFound();
    active = "";
  }

  if (title) {
    document.title = `${title} | ${CONFIG.storeName}`;
  }
  else if (hash === "home") {
    document.title = `${CONFIG.storeName} | ${CONFIG.tagline}`;
  }

  $$("#mainNav a[data-route]").forEach((a) => {
    const on = a.dataset.route === active;

    a.classList.toggle("active", on);

    if (on) {
      a.setAttribute("aria-current", "page");
    } else {
      a.removeAttribute("aria-current");
    }
  });

  closeMenu();
  wireGeneralWhatsApp();

  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

/* ---------------------------------------------------------
   8. MOBILE MENU
   --------------------------------------------------------- */
const menuBtn = $("#menuBtn");
const nav = $("#mainNav");

function closeMenu() {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

document.addEventListener("click", (e) => {
  if (!nav.classList.contains("open")) return;

  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
    closeMenu();
  }
});

/* ---------------------------------------------------------
   9. ORDER REQUEST DIALOG
   --------------------------------------------------------- */
const dialog = $("#orderDialog");
const oName = $("#orderName");
const oCountry = $("#orderCountry");
const oNote = $("#orderNote");
const oSend = $("#orderSend");
const oError = $("#orderError");

let currentProduct = null;

function buildOrderMessage() {
  const p = currentProduct;

  const lines = [
    `Hello ${CONFIG.storeName}, I would like to request an order.`,
    "",
    `Product: ${p.name}`,
    `Format: ${p.format}`,
    `Price: ${formatPrice(p)}`,
    `Name: ${oName.value.trim() || "[your name]"}`,
  ];

  if (oCountry.value.trim()) {
    lines.push(`Country: ${oCountry.value.trim()}`);
  }

  if (oNote.value.trim()) {
    lines.push(`Note: ${oNote.value.trim()}`);
  }

  lines.push(
    "",
    "Please confirm availability and send me the payment details. Thank you!"
  );

  return lines.join("\n");
}

function refreshOrder() {
  if (!currentProduct) return;

  const text = buildOrderMessage();

  $("#orderPreview").textContent = text;
  oSend.href = waLink(text);
}

function openOrder(slug) {
  const p = getProduct(slug);

  if (!p) return;

  currentProduct = p;

  $("#orderProduct").textContent = `${p.name} · ${formatPrice(p)}`;

  oError.hidden = true;

  refreshOrder();

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }

  oName.focus();
}

function closeOrder() {
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

[oName, oCountry, oNote].forEach((el) =>
  el.addEventListener("input", () => {
    refreshOrder();
    oError.hidden = true;
  })
);

oSend.addEventListener("click", (e) => {
  if (!oName.value.trim()) {
    e.preventDefault();
    oError.hidden = false;
    oName.focus();
    return;
  }

  setTimeout(closeOrder, 300);
});

$("#orderCopy").addEventListener("click", () =>
  copyText(buildOrderMessage())
);

$("#orderClose").addEventListener("click", closeOrder);

$("#orderForm").addEventListener("submit", (e) =>
  e.preventDefault()
);

dialog.addEventListener("click", (e) => {
  if (e.target === dialog) closeOrder();
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-order]");

  if (btn) {
    openOrder(btn.dataset.order);
  }
});

/* ---------------------------------------------------------
   10. START-UP
   --------------------------------------------------------- */
function wireGeneralWhatsApp() {
  $$("[data-wa-general]").forEach((a) => {
    a.href = waLink(GENERAL_MESSAGE);
  });
}

function init() {
  $("#year").textContent = new Date().getFullYear();

  $("#footerCategories").innerHTML = CATEGORIES
    .map((c) => `<li><a href="#category-${h(c.slug)}">${h(c.name)}</a></li>`)
    .join("");

  $("#footerEmail").textContent = CONFIG.email;

  $("#navWhatsApp").href = waLink(GENERAL_MESSAGE);
  $("#footerWhatsApp").href = waLink(GENERAL_MESSAGE);

  window.addEventListener("hashchange", route);

  route();
}

init();
