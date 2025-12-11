/* =======================  STYLES (CLEAN UI)  ======================= */

function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --ll-bg: #ffffff;
      --ll-surface: #ffffff;
      --ll-border: rgba(15, 23, 42, 0.10);
      --ll-border-strong: rgba(15, 23, 42, 0.18);
      --ll-accent: #2563eb;
      --ll-accent-soft: rgba(37, 99, 235, 0.10);
      --ll-text: #0f172a;
      --ll-muted: #6b7280;
      --ll-safe: #16a34a;
      --ll-danger: #dc2626;
      --ll-radius-lg: 18px;
      --ll-radius-md: 11px;
      --ll-shadow: 0 22px 45px rgba(15, 23, 42, 0.25);
    }

    #logilens-panel {
      position: fixed;
      top: 88px;
      right: 24px;
      width: 340px;
      max-height: 78vh;
      background: var(--ll-surface);
      border-radius: var(--ll-radius-lg);
      border: 1px solid var(--ll-border);
      box-shadow: var(--ll-shadow);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 12px;
      color: var(--ll-text);
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* HEADER */

    #logilens-header {
      padding: 12px 14px 11px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08);
      background: radial-gradient(circle at top left, #3b82f6, #1d4ed8);
      color: #e5edff;
    }

    #logilens-logo-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    /* LOGO – stylised L with arrow (LogiLeaders style) */
    #logilens-logo {
      position: relative;
      width: 34px;
      height: 34px;
      border-radius: 12px;
      background: #eef2ff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 0 2px rgba(191, 219, 254, 0.9);
      overflow: hidden;
    }
    /* blue L stem */
    #logilens-logo::before {
      content: "";
      position: absolute;
      left: 9px;
      bottom: 7px;
      width: 6px;
      height: 18px;
      border-radius: 999px;
      background: #2563eb;
      box-shadow: 4px 4px 0 0 #2563eb;
    }
    /* orange arrow head */
    #logilens-logo::after {
      content: "";
      position: absolute;
      right: 7px;
      top: 6px;
      width: 0;
      height: 0;
      border-left: 9px solid transparent;
      border-right: 0 solid transparent;
      border-bottom: 12px solid #f97316;
      transform: rotate(18deg);
    }

    #logilens-title-block {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    #logilens-title {
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-size: 11px;
      color: #f9fafb;
    }

    #logilens-subtitle {
      font-size: 10px;
      color: #c7d2fe;
    }

    #logilens-close {
      border: none;
      background: rgba(15, 23, 42, 0.22);
      color: #e5edff;
      cursor: pointer;
      font-size: 15px;
      line-height: 1;
      border-radius: 999px;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease, transform 0.12s ease;
    }

    #logilens-close:hover {
      background: rgba(15, 23, 42, 0.35);
      transform: translateY(-1px);
    }

    /* URL & STATUS */

    #logilens-url {
      padding: 7px 14px 7px;
      font-size: 11px;
      color: var(--ll-muted);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      border-bottom: 1px solid var(--ll-border);
      background: #f9fafb;
    }

    #logilens-domain {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 190px;
    }

    #logilens-badge {
      font-size: 10px;
      padding: 4px 11px;
      border-radius: 999px;
      border: 1px solid var(--ll-border-strong);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #f3f4f6;
      color: var(--ll-muted);
      font-weight: 600;
      text-transform: uppercase;
    }

    #logilens-badge::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--ll-muted);
    }

    #logilens-badge.safe {
      border-color: rgba(22, 163, 74, 0.4);
      color: var(--ll-safe);
      background: #ecfdf3;
    }
    #logilens-badge.safe::before { background: var(--ll-safe); }

    #logilens-badge.danger {
      border-color: rgba(220, 38, 38, 0.4);
      color: var(--ll-danger);
      background: #fef2f2;
    }
    #logilens-badge.danger::before { background: var(--ll-danger); }

    #logilens-badge.medium {
      border-color: rgba(37, 99, 235, 0.4);
      color: #2563eb;
      background: #eff6ff;
    }
    #logilens-badge.medium::before { background: #2563eb; }

    /* BODY LAYOUT */

    #logilens-body {
      display: grid;
      grid-template-columns: 1.25fr 2.1fr;
      background: #ffffff;
      flex: 1;
      min-height: 210px;
    }

    #logilens-menu {
      padding: 10px 10px 10px;
      border-right: 1px solid var(--ll-border);
      background: linear-gradient(180deg,#f9fafb,#f3f4f6);
    }

    #logilens-section-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--ll-muted);
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    #logilens-back {
      border: none;
      background: transparent;
      color: var(--ll-muted);
      font-size: 10px;
      cursor: pointer;
      padding: 0;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .ll-main-item,
    .ll-sub-item {
      width: 100%;
      text-align: left;
      margin-top: 5px;
      padding: 8px 10px;
      border-radius: var(--ll-radius-md);
      border: 1px solid transparent;
      background: transparent;
      cursor: pointer;
      font-size: 11px;
      color: #111827;
      display: flex;
      align-items: center;
      gap: 7px;
      transition: background 0.16s ease, border-color 0.16s ease, transform 0.08s ease;
    }

    .ll-main-item::before,
    .ll-sub-item::before {
      content: "▸";
      font-size: 9px;
      color: var(--ll-muted);
    }

    .ll-main-item:hover,
    .ll-sub-item:hover {
      background: var(--ll-accent-soft);
      border-color: rgba(37, 99, 235, 0.45);
      transform: translateY(-1px);
      color: var(--ll-accent);
    }

    .ll-main-item {
      font-weight: 600;
    }

    .ll-sub-item {
      font-size: 10px;
      padding-left: 12px;
      background: #ffffff;
    }

    /* RESULT PANEL */

    #logilens-result {
      padding: 10px 14px 12px;
      font-size: 11px;
      overflow-y: auto;
      background: #ffffff;
      line-height: 1.6;
    }

    #logilens-result h4 {
      margin: 0 0 6px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #0f172a;
    }

    #logilens-result p {
      margin: 0 0 6px;
      color: var(--ll-muted);
    }

    #logilens-result ul {
      margin: 0 0 6px 16px;
      padding: 0;
      color: #111827;
    }

    #logilens-result li {
      margin-bottom: 3px;
    }

    #logilens-result b {
      color: #0f172a;
    }

    #logilens-result::-webkit-scrollbar {
      width: 6px;
    }
    #logilens-result::-webkit-scrollbar-track {
      background: #f3f4f6;
    }
    #logilens-result::-webkit-scrollbar-thumb {
      background: #cbd5f5;
      border-radius: 999px;
    }

    /* FOOTER */

    #logilens-footer {
      padding: 7px 14px 8px;
      border-top: 1px solid var(--ll-border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 10px;
      color: var(--ll-muted);
      background: #f9fafb;
    }

    #logilens-footer-brand {
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    #logilens-footer button {
      border: 1px solid var(--ll-border-strong);
      background: #ffffff;
      cursor: pointer;
      color: #2563eb;
      font-size: 10px;
      padding: 4px 10px;
      border-radius: 999px;
      margin-left: 4px;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.08s ease;
    }

    #logilens-footer button:hover {
      background: #2563eb;
      border-color: #2563eb;
      color: #ffffff;
      transform: translateY(-1px);
    }
  `;
  document.head.appendChild(style);
}

/* =======================  BASIC HELPERS  ======================= */

const TRUSTED_DOMAINS = [
  'youtube.com',
  'www.youtube.com',
  'bbc.com',
  'www.bbc.com',
  'reuters.com',
  'www.reuters.com',
];

const RISKY_TLDS = ['.ru', '.cn', '.top', '.xyz', '.loan', '.click'];

const SENSATIONAL_WORDS = [
  'shocking',
  'breaking',
  'leaked',
  'exposed',
  "you won't believe",
  'must watch',
  'bombshell',
  'truth about',
  'secret',
  'fake',
  'deepfake',
];

function getDomain() {
  return location.hostname;
}

function computeSafetyScore() {
  const domain = getDomain();
  let score = 70;

  if (location.protocol === 'https:') score += 10;
  else score -= 15;

  if (TRUSTED_DOMAINS.includes(domain)) score += 15;

  if (RISKY_TLDS.some((tld) => domain.endsWith(tld))) score -= 20;

  if (domain.length > 30) score -= 10;

  score = Math.max(0, Math.min(100, score));
  return score;
}

// =======================  DOMAIN SIGNALS ANALYZER  ======================= //

function analyzeDomainSignals() {
  const hostname = getDomain();
  const protocol = location.protocol.replace(':', ''); // "https" or "http"
  const fullUrl = location.href;

  // basic pieces
  const parts = hostname.split('.');
  const tld = parts.length > 1 ? parts[parts.length - 1] : '';
  const subdomainCount = Math.max(parts.length - 2, 0); // e.g., "news.bbc.co.uk" -> subdomains: 2

  const isIpAddress = /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);

  const hasManyHyphens = (hostname.match(/-/g) || []).length >= 3;
  const hasWeirdChars = /[^a-z0-9\.\-]/i.test(hostname);
  const looksLikePunycode = hostname.startsWith('xn--'); // IDN with punycode

  const isShort = hostname.length <= 12;
  const isVeryLong = hostname.length > 40;

  const usesRiskyTld = RISKY_TLDS.some((tldSuffix) => hostname.endsWith(tldSuffix));

  // URL path/query complexity
  const pathLength = location.pathname ? location.pathname.length : 0;
  const queryLength = location.search ? location.search.length : 0;
  const hasVeryLongPath = pathLength > 80;
  const hasVeryLongQuery = queryLength > 120;

  // Build a separate domain-risk score (0 = very risky, 100 = very clean)
  let domainScore = 70; // neutral baseline

  // protocol
  if (protocol === 'https') domainScore += 10;
  else domainScore -= 10;

  // TLD
  if (usesRiskyTld) domainScore -= 15;
  if (['gov', 'edu', 'org'].includes(tld.toLowerCase())) domainScore += 10;

  // length
  if (isShort) domainScore += 5;
  if (isVeryLong) domainScore -= 10;

  // structure
  if (subdomainCount >= 3) domainScore -= 8; // many nested subdomains often sus
  if (hasManyHyphens) domainScore -= 8;
  if (hasWeirdChars || looksLikePunycode) domainScore -= 10;

  if (isIpAddress) domainScore -= 15;

  // URL complexity
  if (hasVeryLongPath) domainScore -= 5;
  if (hasVeryLongQuery) domainScore -= 5;

  // clamp
  domainScore = Math.max(0, Math.min(100, domainScore));

  return {
    hostname,
    protocol,
    tld,
    subdomainCount,
    isIpAddress,
    hasManyHyphens,
    hasWeirdChars,
    looksLikePunycode,
    isShort,
    isVeryLong,
    usesRiskyTld,
    pathLength,
    queryLength,
    hasVeryLongPath,
    hasVeryLongQuery,
    domainScore,
  };
}

function setBadgeFromScore(score) {
  const badge = document.getElementById('logilens-badge');
  if (!badge) return;
  badge.classList.remove('safe', 'danger', 'medium');

  if (score >= 75) {
    badge.textContent = 'SAFE';
    badge.classList.add('safe');
  } else if (score <= 45) {
    badge.textContent = 'DANGER';
    badge.classList.add('danger');
  } else {
    badge.textContent = 'MEDIUM';
    badge.classList.add('medium');
  }
}

function setResultHTML(html) {
  const box = document.getElementById('logilens-result');
  if (box) box.innerHTML = html;
}

// Generic page info (works for normal sites + YouTube)
function getPageInfo() {
  const domain = getDomain();

  let title = document.title || '';
  let description = '';
  let author = '';

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && metaDesc.content) description = metaDesc.content.trim();

  const metaAuthor = document.querySelector('meta[name="author"]');
  if (metaAuthor && metaAuthor.content) author = metaAuthor.content.trim();

  const ogSite = document.querySelector('meta[property="og:site_name"]');
  if (!author && ogSite && ogSite.content) author = ogSite.content.trim();

  // YouTube special case
  if (domain.includes('youtube.com')) {
    const titleEl =
      document.querySelector('h1.title yt-formatted-string') ||
      document.querySelector('h1.ytd-watch-metadata');
    if (titleEl) title = titleEl.innerText.trim();

    const descEl =
      document.querySelector('#description ytd-text-inline-expander') ||
      document.querySelector('#description yt-formatted-string');
    if (descEl) description = descEl.innerText.trim();

    const channelEl =
      document.querySelector('#channel-name a') || document.querySelector('ytd-channel-name a');
    if (channelEl) author = channelEl.innerText.trim() || author;
  }

  return { title, description, author };
}

// =======================  CLAIM EXTRACTOR  ======================= //

function extractMainClaim() {
  const { title, description } = getPageInfo();

  // Prefer title, fallback to first sentence of description
  if (title && title.length > 10) return title.trim();

  if (description && description.length > 20) {
    const firstLine = description.split(/[.!?]/)[0];
    return firstLine.trim();
  }

  // Final fallback: first visible H1/H2
  const h1 = document.querySelector('h1');
  const h2 = document.querySelector('h2');

  if (h1) return h1.innerText.trim();
  if (h2) return h2.innerText.trim();

  return '';
}

// Scan page text for fake/hoax style words
function scanPageForFlags() {
  const text = (document.body.innerText || '').toLowerCase();
  const flagWords = ['fake', 'deepfake', 'edited', 'ai', 'not real', 'hoax'];
  let flagged = 0;
  flagWords.forEach((w) => {
    if (text.includes(w)) flagged++;
  });
  const roughLines = (text.match(/\n/g) || []).length;
  return { total: roughLines, flagged };
}

// =======================  USER RATING STORAGE  ======================= //

const USER_RATING_KEY = 'logilens_user_ratings';

function updateUserRatingLabel(text) {
  const el = document.getElementById('logilens-user-rating');
  if (el) el.textContent = text;
}

function applyUserRatingToUI(domain, rating) {
  if (!rating) {
    updateUserRatingLabel('No rating set');
    return;
  }
  if (rating === 'safe') {
    setBadgeFromScore(95);
    updateUserRatingLabel(`You marked: SAFE for ${domain}`);
  } else if (rating === 'danger') {
    setBadgeFromScore(10);
    updateUserRatingLabel(`You marked: DANGEROUS for ${domain}`);
  }
}

function saveUserRatingForCurrentDomain(rating) {
  const domain = getDomain();

  if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.sync) {
    // Storage not available (non-Chromium browser) – just update UI locally
    applyUserRatingToUI(domain, rating);
    return;
  }

  chrome.storage.sync.get(USER_RATING_KEY, (data) => {
    const ratings = data[USER_RATING_KEY] || {};
    ratings[domain] = {
      rating,
      ts: Date.now(),
    };
    chrome.storage.sync.set({ [USER_RATING_KEY]: ratings }, () => {
      applyUserRatingToUI(domain, rating);
    });
  });
}

function loadUserRatingForCurrentDomain() {
  const domain = getDomain();

  if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.sync) {
    updateUserRatingLabel('No rating set');
    return;
  }

  chrome.storage.sync.get(USER_RATING_KEY, (data) => {
    const ratings = data[USER_RATING_KEY] || {};
    const entry = ratings[domain];
    if (entry && entry.rating) {
      applyUserRatingToUI(domain, entry.rating);
    } else {
      updateUserRatingLabel('No rating set');
    }
  });
}

// =======================  CREDIBILITY SIGNALS ANALYZER  ======================= //

function analyzeCredibilitySignals() {
  const { title, description, author } = getPageInfo();
  const domain = getDomain();
  const text = document.body ? document.body.innerText || '' : '';

  // basic meta / structure
  const hasAuthor = !!author;
  const hasDescription = description && description.length > 40;

  // rough content size
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const longForm = wordCount > 400; // very short pages are often low-info

  // transparency (contact / about)
  const hasContactOrAbout = /contact|about\s+us|privacy\s+policy/i.test(text);

  // published date
  const dateMeta =
    document.querySelector('meta[property="article:published_time"]') ||
    document.querySelector('meta[name="date"]') ||
    document.querySelector('time[datetime]');
  const hasDateMeta = !!dateMeta;
  const hasYearInText = /\b20[0-3][0-9]\b/.test(text); // any year 2000–2039
  const hasDate = hasDateMeta || hasYearInText;

  // external vs internal links
  const links = Array.from(document.querySelectorAll('a[href]'));
  let externalCount = 0;
  links.forEach((a) => {
    try {
      const url = new URL(a.href, location.href);
      if (url.hostname !== domain) externalCount++;
    } catch (e) {}
  });
  const totalLinks = links.length;
  const externalRatio = totalLinks ? externalCount / totalLinks : 0;

  // build a rough "content credibility" score out of 100
  let contentScore = 50; // neutral baseline

  if (hasAuthor) contentScore += 10;
  if (hasDescription) contentScore += 10;
  if (longForm) contentScore += 10;
  if (hasContactOrAbout) contentScore += 10;
  if (hasDate) contentScore += 10;

  // external links: 20–60% external looks normal for articles
  if (externalRatio > 0.2 && externalRatio < 0.6) contentScore += 5;

  // clamp 0–100
  contentScore = Math.max(0, Math.min(100, contentScore));

  return {
    title,
    author,
    wordCount,
    hasAuthor,
    hasDescription,
    longForm,
    hasContactOrAbout,
    hasDate,
    externalCount,
    totalLinks,
    externalRatio,
    contentScore,
  };
}

/* =======================  PANEL CREATION  ======================= */

function createPanel() {
  if (document.getElementById('logilens-panel')) return;

  injectStyles();

  const panel = document.createElement('div');
  panel.id = 'logilens-panel';
  panel.innerHTML = `
    <div id="logilens-header">
      <div id="logilens-logo-wrap">
        <img src="/Users/admin/Documents/DTI - LOGILEADERS/LogiLens - Browser Extension/icons/logo.png" id="logilens-logo" style="object-fit:cover;background:white;padding:5px;"/>
        <div id="logilens-title-block">
          <div id="logilens-title">LOGILENS</div>
          <div id="logilens-subtitle">Credibility assistant</div>
        </div>
      </div>
      <button id="logilens-close">✕</button>
    </div>
    <div id="logilens-url">
      <span id="logilens-domain"></span>
      <span id="logilens-badge" class="medium">MEDIUM</span>
    </div>
    <div id="logilens-body">
      <div id="logilens-menu"></div>
      <div id="logilens-result">
        <h4>Welcome to LogiLens</h4>
        <p>This panel checks basic safety signals of the current website or video in real time.</p>
      </div>
    </div>
        <div id="logilens-footer">
      <span id="logilens-footer-brand">LogiLens</span>
      <span id="logilens-user-rating">No rating set</span>
      <div>
        <button id="logilens-help">Help</button>
        <button id="logilens-report">Report</button>
      </div>
    </div>

  `;
  document.body.appendChild(panel);

  document.getElementById('logilens-close').addEventListener('click', () => panel.remove());

  document.getElementById('logilens-help').addEventListener('click', () => {
    setResultHTML(`
  <h4>Welcome to LOGILENS</h4>
  <p>LogiLens is an advanced real-time credibility and deepfake risk analysis system.</p>
  <ul>
    <li>Source verification using live signals</li>
    <li>Deepfake and manipulation detection</li>
    <li>Public behavior verification</li>
    <li>Trust scoring and reputation tracking</li>
  </ul>
  <p style="margin-top:8px;font-weight:600">Select a tool from the left to begin analysis.</p>
`);
  });

  document.getElementById('logilens-report').addEventListener('click', () => {
    setResultHTML(
      "<h4>Report</h4><p>This extension only helps you think. If you still believe this page is harmful, use the website's own report tools to notify them.</p>",
    );
  });

  initHeaderInfo();
  initMainMenu();
}

function initHeaderInfo() {
  const domainSpan = document.getElementById('logilens-domain');
  const domain = getDomain();
  if (domainSpan) domainSpan.textContent = domain;

  const score = computeSafetyScore();
  setBadgeFromScore(score);

  // Load any saved user rating and apply it on top of the auto score
  loadUserRatingForCurrentDomain();
}

/* =======================  MENUS  ======================= */

function initMainMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Main tools</span>
    </div>
    <button class="ll-main-item" id="ll-source">Source verification</button>
    <button class="ll-main-item" id="ll-deepfake">Deepfake map</button>
    <button class="ll-main-item" id="ll-public">Public verification</button>
    <button class="ll-main-item" id="ll-rating">Ratings</button>
    <button class="ll-main-item" id="ll-feature">Feature analysis</button>
  `;

  document.getElementById('ll-source').onclick = showSourceMenu;
  document.getElementById('ll-deepfake').onclick = showDeepfakeMenu;
  document.getElementById('ll-public').onclick = showPublicMenu;
  document.getElementById('ll-rating').onclick = showRatingMenu;
  document.getElementById('ll-feature').onclick = showFeatureMenu;
}

/* ---------- 1. SOURCE VERIFICATION ---------- */

function showSourceMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Source verification</span>
      <button id="logilens-back">Back</button>
    </div>
    <button class="ll-sub-item" id="ll-cred">Credibility checker</button>
    <button class="ll-sub-item" id="ll-domain">Domain verification</button>
    <button class="ll-sub-item" id="ll-fact">Fact checking (signals)</button>
    <button class="ll-sub-item" id="ll-cross">Cross source (this page)</button>
    <button class="ll-sub-item" id="ll-cite">Source citation check</button>
  `;
  document.getElementById('logilens-back').onclick = initMainMenu;

  document.getElementById('ll-cred').onclick = runCredibility;
  document.getElementById('ll-domain').onclick = runDomain;
  document.getElementById('ll-fact').onclick = runFactSignals;
  document.getElementById('ll-cross').onclick = runCrossSource;
  document.getElementById('ll-cite').onclick = runCitation;
}

function runCredibility() {
  const techScore = computeSafetyScore(); // domain + HTTPS
  const signals = analyzeCredibilitySignals(); // content + meta signals

  // combine both into one overall score
  const overallScore = Math.round((techScore + signals.contentScore) / 2);

  setBadgeFromScore(overallScore); // update SAFE / MEDIUM / DANGER pill

  setResultHTML(`
    <h4>Credibility checker</h4>
    <p><b>Site / channel:</b> ${signals.author || getDomain()}</p>
    <p><b>Title:</b> ${signals.title}</p>
    <ul>
      <li><b>Technical safety score:</b> ${techScore}/100 (HTTPS + domain signals)</li>
      <li><b>Content credibility score:</b> ${
        signals.contentScore
      }/100 (author, length, links, etc.)</li>
      <li><b>Overall credibility estimate:</b> ${overallScore}/100</li>
    </ul>
    <p><b>Details from this page:</b></p>
    <ul>
      <li>Author / channel name present: <b>${signals.hasAuthor ? 'Yes' : 'No'}</b></li>
      <li>Good length description / meta description: <b>${
        signals.hasDescription ? 'Yes' : 'No'
      }</b></li>
      <li>Approximate word count on page: <b>${signals.wordCount}</b> words (${
    signals.longForm ? 'long-form content' : 'very short content'
  })</li>
      <li>"Contact / About / Privacy" text on page: <b>${
        signals.hasContactOrAbout ? 'Yes' : 'No'
      }</b></li>
      <li>Published date (meta or year in text): <b>${signals.hasDate ? 'Yes' : 'No'}</b></li>
      <li>Links on page: <b>${signals.totalLinks}</b> total, about <b>${
    signals.externalCount
  }</b> external (${(signals.externalRatio * 100).toFixed(0)}% external)</li>
    </ul>
    <p><b>Reminder:</b> LogiLens does not know the absolute truth of the content. It reads real signals from this page (HTTPS, domain, author, links, length) to help you decide if the source <i>looks</i> responsible or suspicious.</p>
  `);
}

function runDomain() {
  const techScore = computeSafetyScore(); // from earlier helper
  const d = analyzeDomainSignals(); // detailed domain info

  // Combine technical + domain style into one view
  const combinedScore = Math.round((techScore + d.domainScore) / 2);

  setBadgeFromScore(combinedScore);

  setResultHTML(`
    <h4>Domain verification</h4>
    <p><b>Domain:</b> ${d.hostname}</p>
    <ul>
      <li><b>Protocol:</b> ${d.protocol.toUpperCase()} ${
    d.protocol === 'https' ? '✅ (encrypted)' : '⚠️ (not encrypted)'
  }</li>
      <li><b>Top-level domain (TLD):</b> .${d.tld || 'unknown'} ${
    d.usesRiskyTld ? '⚠️ (in demo risky list)' : ''
  }</li>
      <li><b>Subdomains:</b> ${d.subdomainCount} ${
    d.subdomainCount >= 3 ? '⚠️ (many nested subdomains)' : ''
  }</li>
      <li><b>Looks like IP address:</b> <b>${d.isIpAddress ? 'Yes ⚠️' : 'No'}</b></li>
      <li><b>Hyphens in domain:</b> ${
        d.hasManyHyphens ? 'Many (could be suspicious) ⚠️' : 'Normal'
      }</li>
      <li><b>Weird characters/punycode:</b> ${
        d.hasWeirdChars || d.looksLikePunycode ? 'Yes ⚠️' : 'No'
      }</li>
      <li><b>Domain length:</b> ${d.hostname.length} characters ${
    d.isShort ? '(short & clean ✔️)' : d.isVeryLong ? '(very long ⚠️)' : ''
  }</li>
      <li><b>URL path length:</b> ${d.pathLength} ${
    d.hasVeryLongPath ? '⚠️ (very long / complex)' : ''
  }</li>
      <li><b>Query string length:</b> ${d.queryLength} ${
    d.hasVeryLongQuery ? '⚠️ (very long / tracking or suspicious)' : ''
  }</li>
    </ul>
    <p><b>Scores:</b></p>
    <ul>
      <li>Technical safety score (HTTPS + basic domain): <b>${techScore}/100</b></li>
      <li>Domain-style score (structure, TLD, length, IP, etc.): <b>${d.domainScore}/100</b></li>
      <li><b>Combined domain trust estimate:</b> <b>${combinedScore}/100</b></li>
    </ul>
    <p><b>How to read this:</b> A low combined score with many ⚠️ items means the URL
    <i>looks</i> like something you should double-check before trusting or entering data.
    A high score with clean structure still does <i>not</i> guarantee the content is true, only that the domain itself looks normal.</p>
  `);
}

async function runFactSignals() {
  const claim = extractMainClaim();

  if (!claim) {
    setResultHTML('<h4>Fact Checking</h4><p>No clear claim detected on this page.</p>');
    return;
  }

  setResultHTML(`
    <h4>Fact Checking (Live)</h4>
    <p><b>Detected claim:</b> "${claim}"</p>
    <p>Checking against global fact-check databases...</p>
  `);

  try {
    const API_KEY = 'AIzaSyDpdjcbb3zbrGbgA4YE56PVEZm3s8ydWCw';

    const url =
      'https://factchecktools.googleapis.com/v1alpha1/claims:search?query=' +
      encodeURIComponent(claim) +
      '&key=' +
      API_KEY;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.claims || data.claims.length === 0) {
      runHeuristicFactFallback(claim);
      return;
    }

    const c = data.claims[0];
    const review = c.claimReview[0];

    const verdict = review.textualRating;
    const publisher = review.publisher.name;
    const reviewUrl = review.url;

    setResultHTML(`
      <h4>Fact Checking (Verified Result)</h4>
      <p><b>Claim:</b> ${c.text}</p>
      <ul>
        <li><b>Verdict:</b> ${verdict}</li>
        <li><b>Fact-check source:</b> ${publisher}</li>
        <li><b>Review link:</b> <a href="${reviewUrl}" target="_blank">Open source</a></li>
      </ul>
      <p>This result comes from a professional journalist fact-checking organization.</p>
    `);

    // Update badge
    if (verdict.toLowerCase().includes('false')) setBadgeFromScore(20);
    else if (verdict.toLowerCase().includes('true')) setBadgeFromScore(90);
    else setBadgeFromScore(50);
  } catch (err) {
    runHeuristicFactFallback(claim);
  }
}

// =======================  FACT CHECK FALLBACK (NO API)  ======================= //

function runHeuristicFactFallback(claim) {
  const lower = claim.toLowerCase();

  const dangerPhrases = [
    'shocking truth',
    "they don't want you to know",
    'secret revealed',
    'exposed',
    '100% proof',
    'guaranteed',
    'miracle',
    'instantly',
  ];

  const hits = dangerPhrases.filter((p) => lower.includes(p));

  let riskLevel = 'Medium';
  let badgeScore = 50;

  if (hits.length >= 2) {
    riskLevel = 'High (clickbait / misinformation style)';
    badgeScore = 20;
  } else if (hits.length === 1) {
    riskLevel = 'Medium (sensational tone)';
    badgeScore = 45;
  } else {
    riskLevel = 'Low (neutral language)';
    badgeScore = 75;
  }

  setBadgeFromScore(badgeScore);

  setResultHTML(`
    <h4>Fact Checking (Heuristic Analysis)</h4>
    <p><b>Claim:</b> "${claim}"</p>
    <ul>
      <li><b>Language risk level:</b> ${riskLevel}</li>
      <li><b>Sensational phrases found:</b> ${hits.length ? hits.join(', ') : 'None'}</li>
    </ul>
    <p>No professional fact-checking article was found for this claim yet. This analysis is based on linguistic risk patterns only.</p>
  `);
}

// =======================  CROSS SOURCE (REAL-TIME)  ======================= //

async function runCrossSource() {
  const claim = extractMainClaim();

  if (!claim) {
    setResultHTML(`
      <h4>Cross source (real-time)</h4>
      <p>No clear main claim detected on this page. Try using a page with a clear headline or news article.</p>
    `);
    return;
  }

  setResultHTML(`
    <h4>Cross source (real-time)</h4>
    <p><b>Detected claim:</b> "${claim}"</p>
    <p>Searching other websites for the same / similar claim...</p>
  `);

  try {
    // ⚠️ YOU MUST CREATE A GOOGLE CUSTOM SEARCH ENGINE (CSE) AND ADD YOUR VALUES HERE
    const SEARCH_API_KEY = 'AIzaSyDpdjcbb3zbrGbgA4YE56PVEZm3s8ydWCw';
    const SEARCH_CX = 'f7702882f7a614145';

    const url =
      'https://www.googleapis.com/customsearch/v1' +
      '?key=' +
      encodeURIComponent(SEARCH_API_KEY) +
      '&cx=' +
      encodeURIComponent(SEARCH_CX) +
      '&q=' +
      encodeURIComponent(claim);

    const res = await fetch(url);
    const data = await res.json();

    if (!data.items || !data.items.length) {
      runCrossSourceFallback(claim);
      return;
    }

    // Take top 5 results
    const top = data.items.slice(0, 5);

    const domains = top
      .map((item) => {
        try {
          const u = new URL(item.link);
          return u.hostname.replace(/^www\./, '');
        } catch (e) {
          return '';
        }
      })
      .filter(Boolean);

    const uniqueDomains = Array.from(new Set(domains));

    // How many are in our trusted list?
    const trustedHits = domains.filter(
      (d) => TRUSTED_DOMAINS.includes(d) || TRUSTED_DOMAINS.includes('www.' + d),
    ).length;

    // Build diversity / trust score
    let diversityScore = 50;

    if (uniqueDomains.length >= 4) diversityScore += 20;
    else if (uniqueDomains.length >= 2) diversityScore += 10;

    if (trustedHits >= 2) diversityScore += 20;
    else if (trustedHits === 1) diversityScore += 10;

    diversityScore = Math.max(0, Math.min(100, diversityScore));

    setBadgeFromScore(diversityScore);

    const listHtml = top
      .map((item, idx) => {
        let host = '';
        try {
          host = new URL(item.link).hostname.replace(/^www\./, '');
        } catch (e) {}

        const isTrusted = TRUSTED_DOMAINS.includes(host) || TRUSTED_DOMAINS.includes('www.' + host);

        return `
          <li>
            <b>${idx + 1}. <a href="${item.link}" target="_blank">${item.title}</a></b><br/>
            <span style="font-size:10px; color:#6b7280;">${host} ${
          isTrusted ? '· trusted (demo list)' : ''
        }</span><br/>
            <span>${item.snippet || ''}</span>
          </li>
        `;
      })
      .join('');

    setResultHTML(`
      <h4>Cross source (real-time)</h4>
      <p><b>Claim:</b> "${claim}"</p>
      <ul>
        <li><b>Distinct domains reporting it:</b> ${uniqueDomains.length}</li>
        <li><b>Trusted news domains (demo list) among results:</b> ${trustedHits}</li>
        <li><b>Cross-source credibility score:</b> ${diversityScore}/100</li>
      </ul>
      <p><b>Top matching sources:</b></p>
      <ul>${listHtml}</ul>
      <p><b>How to read this:</b> If multiple independent, reputable sites report the same claim,
      it is usually more credible. If only low-quality / unknown sites talk about it, be careful.</p>
    `);
  } catch (err) {
    console.error('Cross source error:', err);
    runCrossSourceFallback(claim);
  }
}

function runCrossSourceFallback(claim) {
  setBadgeFromScore(50); // neutral

  setResultHTML(`
    <h4>Cross source (manual fallback)</h4>
    <p><b>Claim:</b> "${claim}"</p>
    <p>LogiLens could not fetch live results (no search API response).</p>
    <p>You can still quickly cross-check this claim by:</p>
    <ul>
      <li>Opening a new tab and searching the exact claim text.</li>
      <li>Checking if multiple independent, reputable sites report the same thing.</li>
      <li>Comparing headlines and dates across sources.</li>
    </ul>
    <p>Once you set up Google Custom Search (API key + CX) this step will show live source links here.</p>
  `);
}

// =======================  SOURCE CITATION (REAL-TIME)  ======================= //

async function runCitation() {
  const { title, description } = getPageInfo();
  const pageText = (description || '') + ' ' + (document.body.innerText || '');

  // ✅ 1. Detect outgoing links from the page
  const links = Array.from(document.querySelectorAll('a[href]'))
    .map((a) => a.href)
    .filter((href) => href.startsWith('http'));

  // ✅ 2. Count external citations
  const currentDomain = getDomain();
  let externalLinks = [];

  links.forEach((link) => {
    try {
      const u = new URL(link);
      if (u.hostname !== currentDomain) externalLinks.push(u.hostname);
    } catch (e) {}
  });

  const uniqueCitations = [...new Set(externalLinks)];

  // ✅ 3. Detect citation-related words
  const hasCitationWords = /source|reference|study|journal|report|according to/i.test(pageText);

  // ✅ Show loading first
  setResultHTML(`
    <h4>Source citation (real-time)</h4>
    <p>Scanning this page for live citation signals...</p>
  `);

  // ✅ 4. Now verify if this topic exists in academic / journalism databases (OpenAlex)
  try {
    const query = extractMainClaim() || title;

    const res = await fetch('https://api.openalex.org/works?search=' + encodeURIComponent(query));

    const data = await res.json();

    const researchMatches = data.results || [];
    const foundInResearch = researchMatches.length > 0;

    // ✅ Compute citation credibility score
    let citationScore = 40;

    if (uniqueCitations.length >= 3) citationScore += 25;
    else if (uniqueCitations.length >= 1) citationScore += 15;

    if (hasCitationWords) citationScore += 10;
    if (foundInResearch) citationScore += 25;

    citationScore = Math.min(100, citationScore);

    setBadgeFromScore(citationScore);

    setResultHTML(`
      <h4>Source citation (real-time verified)</h4>
      <p><b>Detected Claim:</b> ${query || 'Not detected'}</p>

      <ul>
        <li><b>External sources linked on this page:</b> ${uniqueCitations.length}</li>
        <li><b>Citation keywords detected:</b> ${hasCitationWords ? 'Yes ✅' : 'No ⚠️'}</li>
        <li><b>Appears in global research/news databases:</b> ${
          foundInResearch ? 'Yes ✅' : 'No ⚠️'
        }</li>
        <li><b>Real-time citation trust score:</b> <b>${citationScore}/100</b></li>
      </ul>

      ${
        uniqueCitations.length
          ? `<p><b>Linked citation domains:</b></p>
             <ul>
               ${uniqueCitations.map((d) => `<li>${d}</li>`).join('')}
             </ul>`
          : '<p><b>No external citations were found on this page.</b></p>'
      }

      ${
        foundInResearch
          ? `<p><b>Research/Journal Matches Found:</b></p>
             <ul>
               ${researchMatches
                 .slice(0, 4)
                 .map(
                   (r) => `
                 <li>
                   <b>${r.title}</b><br/>
                   <span style="font-size:10px;">
                     ${r.host_venue?.display_name || 'Unknown Journal'}
                   </span>
                 </li>
               `,
                 )
                 .join('')}
             </ul>`
          : '<p>No academic or global research references were found for this claim.</p>'
      }

      <p><b>Meaning:</b> Pages that provide external citations + appear in global databases are generally more trustworthy.</p>
    `);
  } catch (e) {
    console.error('Citation API error:', e);

    setBadgeFromScore(50);

    setResultHTML(`
      <h4>Source citation (fallback mode)</h4>
      <p>Live academic lookup failed due to network or API issue.</p>
      <ul>
        <li>External links found: ${uniqueCitations.length}</li>
        <li>Citation language used: ${hasCitationWords ? 'Yes' : 'No'}</li>
      </ul>
      <p>You can still manually verify cited links by opening them.</p>
    `);
  }
}

/* ---------- 2. DEEPFAKE MAP ---------- */

function showDeepfakeMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Deepfake map</span>
      <button id="logilens-back">Back</button>
    </div>
    <button class="ll-sub-item" id="ll-g-rating">Platform / reputation</button>
    <button class="ll-sub-item" id="ll-tor">Tor / dark-web style</button>
    <button class="ll-sub-item" id="ll-site-risk">Website risk profile</button>
    <button class="ll-sub-item" id="ll-deepfake-clues">“Deepfake?” text clues</button>
  `;
  document.getElementById('logilens-back').onclick = initMainMenu;

  document.getElementById('ll-g-rating').onclick = runPlatformRating;
  document.getElementById('ll-tor').onclick = runTorCheck;
  document.getElementById('ll-site-risk').onclick = runSiteRisk;
  document.getElementById('ll-deepfake-clues').onclick = runDeepfakeClues;
}

// =======================  PLATFORM / REPUTATION (REAL-TIME)  ======================= //

function runPlatformRating() {
  const domain = getDomain();
  let reputationScore = 50;
  let reputationLevel = 'Mixed';
  let signals = [];

  // ✅ Known trusted platforms
  const trustedPlatforms = [
    'youtube.com',
    'facebook.com',
    'instagram.com',
    'twitter.com',
    'x.com',
    'tiktok.com',
    'vimeo.com',
    'bbc.com',
    'reuters.com',
    'ndtv.com',
    'thehindu.com',
  ];

  // ✅ Risky TLDs
  const riskyTlds = ['.ru', '.cn', '.xyz', '.top', '.loan', '.click'];

  const isHttps = location.protocol === 'https:';
  const isTrustedPlatform = trustedPlatforms.some((d) => domain.includes(d));
  const isRiskyTld = riskyTlds.some((tld) => domain.endsWith(tld));
  const hasManyHyphens = (domain.match(/-/g) || []).length >= 3;
  const isIpDomain = /^\d{1,3}(\.\d{1,3}){3}$/.test(domain);

  // ✅ Apply scoring
  if (isHttps) {
    reputationScore += 15;
    signals.push('Secure HTTPS connection ✅');
  } else {
    reputationScore -= 15;
    signals.push('Not using HTTPS ⚠️');
  }

  if (isTrustedPlatform) {
    reputationScore += 30;
    signals.push('Recognized large trusted platform ✅');
  }

  if (isRiskyTld) {
    reputationScore -= 20;
    signals.push('Risky top-level domain ⚠️');
  }

  if (hasManyHyphens) {
    reputationScore -= 10;
    signals.push('Suspicious hyphen-heavy domain ⚠️');
  }

  if (isIpDomain) {
    reputationScore -= 25;
    signals.push('IP-based domain (high risk) ❌');
  }

  // ✅ Clamp score
  reputationScore = Math.max(0, Math.min(100, reputationScore));

  // ✅ Final verdict
  if (reputationScore >= 75) reputationLevel = 'Trusted';
  else if (reputationScore <= 40) reputationLevel = 'Risky';
  else reputationLevel = 'Mixed';

  // ✅ Update badge
  setBadgeFromScore(reputationScore);

  // ✅ UI Output
  setResultHTML(`
    <h4>Platform / Reputation (Real-Time)</h4>
    <p><b>Current Platform:</b> ${domain}</p>

    <ul>
      ${signals.map((s) => `<li>${s}</li>`).join('')}
      <li><b>Live Reputation Score:</b> ${reputationScore}/100</li>
      <li><b>Platform Trust Level:</b> ${reputationLevel}</li>
    </ul>

    <p><b>Meaning:</b> This analysis uses real-time URL, security protocol, known platform reputation and phishing-style patterns to estimate how safe this platform is.</p>
  `);
}

// =======================  TOR / DARK-WEB STYLE (REAL-TIME)  ======================= //

function runTorCheck() {
  const domain = getDomain();
  const protocol = location.protocol.replace(':', ''); // "http" or "https"
  const fullUrl = location.href;

  const pathAndQuery = (location.pathname || '') + (location.search || '');

  // 1) Direct .onion detection (real Tor hidden services)
  const isOnionDomain = domain.endsWith('.onion');

  // 2) Long, random host like many onion / phishing domains
  const strippedHost = domain.replace(/\./g, '');
  const looksRandomHost =
    strippedHost.length >= 25 &&
    /[a-z2-7]{20,}/i.test(strippedHost) && // long base32-like run
    !/[aeiou]{3,}/i.test(strippedHost); // not many vowels in a row

  // 3) Suspicious port (non-standard)
  const suspiciousPort =
    location.port && location.port !== '80' && location.port !== '443' && location.port !== '';

  // 4) Dark-web related words in URL or page text
  const bodyText = (document.body && document.body.innerText) || '';
  const hasDarkWebTerms =
    /darkweb|dark web|deep web|hidden service|onion link|tor browser/i.test(bodyText) ||
    /darkweb|deepweb|onion|hidden-service/i.test(pathAndQuery);

  // 5) HTTPS check (surface web usually HTTPS, many shady mirrors are plain HTTP)
  const isHttps = protocol === 'https';

  // Safety-style score (high = looks normal/safe, low = looks dark-web / shady)
  let safetyScore = 80; // start optimistic

  if (isOnionDomain) {
    safetyScore -= 40;
  }
  if (looksRandomHost) {
    safetyScore -= 20;
  }
  if (suspiciousPort) {
    safetyScore -= 10;
  }
  if (!isHttps && protocol === 'http') {
    safetyScore -= 5;
  }
  if (hasDarkWebTerms) {
    safetyScore -= 10;
  }

  safetyScore = Math.max(0, Math.min(100, safetyScore));

  let riskLabel = '';
  if (safetyScore >= 70) {
    riskLabel = 'Normal surface-web style';
  } else if (safetyScore >= 40) {
    riskLabel = 'Possibly dark-web / hidden-service style';
  } else {
    riskLabel = 'High dark-web / hidden-service style';
  }

  // Update main SAFE / MEDIUM / DANGER badge using safetyScore
  setBadgeFromScore(safetyScore);

  setResultHTML(`
    <h4>Tor / Dark-web style check (Real-Time)</h4>
    <p><b>Domain:</b> ${domain}</p>
    <p><b>Full URL:</b> ${fullUrl}</p>
    <ul>
      <li>.onion hidden-service domain: <b>${isOnionDomain ? 'Yes ⚠️' : 'No'}</b></li>
      <li>Long random-looking hostname: <b>${looksRandomHost ? 'Yes ⚠️' : 'No'}</b></li>
      <li>Suspicious non-standard port: <b>${suspiciousPort ? 'Yes ⚠️' : 'No'}</b></li>
      <li>“dark web / onion / hidden service” terms on page/URL: <b>${
        hasDarkWebTerms ? 'Yes ⚠️' : 'No'
      }</b></li>
      <li>Connection protocol: <b>${protocol.toUpperCase()}${
    isHttps ? ' (encrypted ✅)' : ' (not encrypted ⚠️)'
  }</b></li>
      <li><b>Dark-web style safety score:</b> ${safetyScore}/100</li>
      <li><b>Risk interpretation:</b> ${riskLabel}</li>
    </ul>
    <p><b>Note:</b> This does not say if the content is good or bad. It only checks if the URL & page
    <i>look</i> like Tor/dark-web or phishing-style infrastructure. Use this together with other LogiLens tools.</p>
  `);
}

// =======================  WEBSITE RISK PROFILE (REAL-TIME)  ======================= //

function runSiteRisk() {
  const techScore = computeSafetyScore(); // HTTPS + basic domain
  const d = analyzeDomainSignals(); // detailed domain structure
  const { total, flagged } = scanPageForFlags(); // "fake / hoax / deepfake" mentions

  const { title } = getPageInfo();
  const lowerTitle = (title || '').toLowerCase();
  const sensationalHits = SENSATIONAL_WORDS.filter((w) => lowerTitle.includes(w));

  // --- Dark-web / hidden-service style hints (same idea as Tor check) ---
  const domain = getDomain();
  const protocol = location.protocol.replace(':', '');
  const pathAndQuery = (location.pathname || '') + (location.search || '');
  const bodyText = (document.body && document.body.innerText) || '';

  const isOnionDomain = domain.endsWith('.onion');
  const strippedHost = domain.replace(/\./g, '');
  const looksRandomHost =
    strippedHost.length >= 25 &&
    /[a-z2-7]{20,}/i.test(strippedHost) &&
    !/[aeiou]{3,}/i.test(strippedHost);

  const suspiciousPort =
    location.port && location.port !== '80' && location.port !== '443' && location.port !== '';

  const hasDarkWebTerms =
    /darkweb|dark web|deep web|hidden service|onion link|tor browser/i.test(bodyText) ||
    /darkweb|deepweb|onion|hidden-service/i.test(pathAndQuery);

  // ---------- Build overall safety score (0 = very risky, 100 = safer) ----------

  // Start from average of technical + domain scores
  let safetyScore = Math.round((techScore + d.domainScore) / 2);

  // Domain-level risks
  if (d.usesRiskyTld) safetyScore -= 10;
  if (d.isIpAddress) safetyScore -= 15;
  if (d.hasManyHyphens) safetyScore -= 8;
  if (d.hasWeirdChars || d.looksLikePunycode) safetyScore -= 8;
  if (d.isVeryLong) safetyScore -= 6;

  // Dark-web style penalties
  if (isOnionDomain) safetyScore -= 40;
  if (looksRandomHost) safetyScore -= 15;
  if (suspiciousPort) safetyScore -= 8;
  if (!/^https$/i.test(protocol)) safetyScore -= 5;
  if (hasDarkWebTerms) safetyScore -= 8;

  // Content/behaviour warnings
  if (sensationalHits.length >= 2) safetyScore -= 10;
  else if (sensationalHits.length === 1) safetyScore -= 5;

  if (flagged >= 3) safetyScore -= 10; // many "fake/hoax/deepfake" mentions
  else if (flagged > 0) safetyScore -= 5;

  // Clamp 0–100
  safetyScore = Math.max(0, Math.min(100, safetyScore));

  // Risk label
  let riskLabel = 'Medium risk';
  if (safetyScore >= 75) riskLabel = 'Low risk (safer)';
  else if (safetyScore <= 45) riskLabel = 'High risk';

  // Update top badge
  setBadgeFromScore(safetyScore);

  // ---------- UI output ----------

  setResultHTML(`
    <h4>Website risk profile (Real-Time)</h4>
    <p><b>Domain:</b> ${domain}</p>
    <ul>
      <li><b>Overall website safety score:</b> ${safetyScore}/100</li>
      <li><b>Risk level:</b> ${riskLabel}</li>
    </ul>

    <p><b>Technical & domain signals:</b></p>
    <ul>
      <li>Technical safety score (HTTPS + basic domain): ${techScore}/100</li>
      <li>Domain-style score (length, TLD, structure): ${d.domainScore}/100</li>
      <li>Risky TLD in demo list: <b>${d.usesRiskyTld ? 'Yes ⚠️' : 'No'}</b></li>
      <li>IP-based domain: <b>${d.isIpAddress ? 'Yes ⚠️' : 'No'}</b></li>
      <li>Many hyphens / weird characters: <b>${
        d.hasManyHyphens || d.hasWeirdChars || d.looksLikePunycode ? 'Yes ⚠️' : 'No'
      }</b></li>
      <li>Very long domain / URL path: <b>${
        d.isVeryLong || d.hasVeryLongPath ? 'Yes ⚠️' : 'No'
      }</b></li>
    </ul>

    <p><b>Dark-web / hidden-service style hints:</b></p>
    <ul>
      <li>.onion hidden-service domain: <b>${isOnionDomain ? 'Yes ⚠️' : 'No'}</b></li>
      <li>Random-looking hostname: <b>${looksRandomHost ? 'Yes ⚠️' : 'No'}</b></li>
      <li>Suspicious non-standard port: <b>${suspiciousPort ? 'Yes ⚠️' : 'No'}</b></li>
      <li>“dark web / onion / hidden service” terms on page/URL: <b>${
        hasDarkWebTerms ? 'Yes ⚠️' : 'No'
      }</b></li>
    </ul>

    <p><b>Content / behaviour signals:</b></p>
    <ul>
      <li>Sensational words in title: <b>${
        sensationalHits.length ? sensationalHits.join(', ') : 'None'
      }</b></li>
      <li>Mentions of words like fake / hoax / deepfake / edited / AI on page: <b>${flagged}</b></li>
    </ul>

    <p><b>How to use this:</b> A low safety score with many ⚠️ items means the site <i>looks</i> technically and structurally risky and you should be very careful with deepfake or misinformation content here. A high score does <i>not</i> guarantee truth, but it means the infrastructure looks normal.</p>
  `);
}

// =======================  DEEPFAKE TEXT CLUES (REAL-TIME)  ======================= //

function runDeepfakeClues() {
  const { title, description } = getPageInfo();
  const bodyText = (document.body && document.body.innerText) || '';
  const allText = `${title} ${description} ${bodyText}`.toLowerCase();

  // ✅ Known deepfake / AI manipulation keywords
  const deepfakeKeywords = [
    'deepfake',
    'ai generated',
    'ai video',
    'synthetic media',
    'face swap',
    'voice clone',
    'voice cloning',
    'fake interview',
    'edited video',
    'digitally altered',
    'generated by ai',
    'real or fake',
    'this is not real',
    'cgi',
  ];

  // ✅ Clickbait / viral misinformation style words
  const hypeWords = [
    'shocking',
    'unbelievable',
    "you won't believe",
    'must watch',
    'viral',
    'exposed',
    'leaked',
    'secret footage',
    '100% proof',
    'insane',
    'guaranteed',
    'watch till end',
  ];

  // ✅ Count keyword matches
  const deepfakeHits = deepfakeKeywords.filter((k) => allText.includes(k));
  const hypeHits = hypeWords.filter((k) => allText.includes(k));

  // ✅ Metadata & structure checks
  const hasDisclaimer = /for entertainment|parody|satire|not real|fictional/i.test(allText);

  const hasWatermarkText = /tiktok|reels|shorts|edited with|capcut|alight motion/i.test(allText);

  const hasAiToolMention = /midjourney|runway|sora|d-id|pika labs|stable diffusion/i.test(allText);

  // ✅ Long repeated phrases (often AI caption spam)
  const repeatedPhrase = /(.{15,})\1{2,}/i.test(allText);

  // ✅ Engagement bait (fake videos often use this)
  const engagementBait = /like and subscribe|share this|tag your friend|comment below/i.test(
    allText,
  );

  // ✅ Scoring
  let deepfakeRiskScore = 50;

  if (deepfakeHits.length >= 2) deepfakeRiskScore -= 20;
  else if (deepfakeHits.length === 1) deepfakeRiskScore -= 10;

  if (hypeHits.length >= 2) deepfakeRiskScore -= 15;
  else if (hypeHits.length === 1) deepfakeRiskScore -= 8;

  if (hasAiToolMention) deepfakeRiskScore -= 15;
  if (hasWatermarkText) deepfakeRiskScore -= 8;
  if (repeatedPhrase) deepfakeRiskScore -= 10;

  if (hasDisclaimer) deepfakeRiskScore += 15; // good signal
  if (!description || description.length < 40) deepfakeRiskScore -= 8;
  if (engagementBait) deepfakeRiskScore -= 5;

  deepfakeRiskScore = Math.max(0, Math.min(100, deepfakeRiskScore));

  // ✅ Verdict
  let verdict = 'Unclear / Mixed signals';
  if (deepfakeRiskScore >= 75) verdict = 'Low deepfake risk (textually looks natural)';
  else if (deepfakeRiskScore <= 40) verdict = 'High deepfake / synthetic media risk';

  // ✅ Update global badge
  setBadgeFromScore(deepfakeRiskScore);

  // ✅ UI Output
  setResultHTML(`
    <h4>“Deepfake?” Text Clues (Real-Time)</h4>
    <p><b>Title:</b> ${title || 'N/A'}</p>

    <ul>
      <li><b>Deepfake / AI-related words found:</b> ${
        deepfakeHits.length ? deepfakeHits.join(', ') : 'None'
      }</li>
      <li><b>Viral / hype phrases detected:</b> ${
        hypeHits.length ? hypeHits.join(', ') : 'None'
      }</li>
      <li><b>AI tool mentions:</b> ${hasAiToolMention ? 'Yes ⚠️' : 'No'}</li>
      <li><b>Editing / watermark clues:</b> ${hasWatermarkText ? 'Yes ⚠️' : 'No'}</li>
      <li><b>Parody / fiction disclaimer:</b> ${hasDisclaimer ? 'Yes ✅' : 'No'}</li>
      <li><b>Repeated AI-like phrasing:</b> ${repeatedPhrase ? 'Yes ⚠️' : 'No'}</li>
      <li><b>Engagement bait detected:</b> ${engagementBait ? 'Yes ⚠️' : 'No'}</li>
    </ul>

    <ul>
      <li><b>Text-based deepfake risk score:</b> ${deepfakeRiskScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>

    <p><b>Important:</b> This check analyses <i>language patterns and metadata</i> only.
    A real deepfake can still avoid these hints. Always combine this with:
    Face movement, Lip sync, Lighting, and Website risk profile.</p>
  `);
}

/* ---------- 3. PUBLIC VERIFICATION ---------- */

function showPublicMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Public verification</span>
      <button id="logilens-back">Back</button>
    </div>
    <button class="ll-sub-item" id="ll-fake-news">Fake/hoax signals in text</button>
    <button class="ll-sub-item" id="ll-reverse">Reverse image guidance</button>
    <button class="ll-sub-item" id="ll-alerts">Misinformation style signals</button>
    <button class="ll-sub-item" id="ll-community">Community disagreement</button>
  `;
  document.getElementById('logilens-back').onclick = initMainMenu;

  document.getElementById('ll-fake-news').onclick = runFakeNewsSignals;
  document.getElementById('ll-reverse').onclick = runReverseGuidance;
  document.getElementById('ll-alerts').onclick = runMisinfoSignals;
  document.getElementById('ll-community').onclick = runCommunityCheck;
}

// =======================  FAKE / HOAX SIGNALS (REAL-TIME)  ======================= //

function runFakeNewsSignals() {
  const rawText = (document.body && document.body.innerText) || '';
  const text = rawText.trim();
  const lower = text.toLowerCase();

  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const { total, flagged } = scanPageForFlags(); // uses fake / hoax / deepfake / edited / AI

  // Extra fake/hoax-related words
  const fakeWords = [
    'fake',
    'hoax',
    'not real',
    'fabricated',
    'debunked',
    'misleading',
    'scam',
    'fraud',
    'propaganda',
    'fake news',
    'manipulated',
  ];

  const conspiracyPhrases = [
    "they don't want you to know",
    'mainstream media lies',
    'wake up sheeple',
    'hidden truth',
    'secret agenda',
    'globalist plot',
    'new world order',
  ];

  const urgentPhrases = [
    'share this now',
    'before they delete this',
    'forward this to everyone',
    "must watch before it's gone",
    'only real ones know',
    'they are hiding this',
  ];

  // Count occurrences
  function countHits(list, target) {
    let count = 0;
    list.forEach((w) => {
      if (target.includes(w.toLowerCase())) count++;
    });
    return count;
  }

  const fakeWordHits = countHits(fakeWords, lower);
  const conspiracyHits = countHits(conspiracyPhrases, lower);
  const urgentHits = countHits(urgentPhrases, lower);

  // ALL-CAPS shouting lines
  const allCapsLines = lines.filter((l) => {
    if (l.length < 12) return false;
    const hasLetters = /[A-Za-z]/.test(l);
    return hasLetters && l === l.toUpperCase();
  });

  // Excessive exclamation marks
  const exclamations = (text.match(/!/g) || []).length;
  const exclamationDensity = text.length > 0 ? (exclamations / text.length) * 1000 : 0; // per 1000 chars

  // Very short but dramatic headline?
  const firstLine = lines[0] || '';
  const firstLineUpper = firstLine.toUpperCase();
  const isShortDramaticHeadline =
    firstLine.length < 60 && /SHOCKING|BREAKING|UNBELIEVABLE|EXPOSED|LEAKED/.test(firstLineUpper);

  // ----------------- Build risk score -----------------

  let riskScore = 60; // start in the middle

  // If the page itself uses "fake / hoax / deepfake / edited / AI" a lot
  if (flagged >= 5) riskScore -= 15;
  else if (flagged >= 2) riskScore -= 8;

  if (fakeWordHits >= 5) riskScore -= 15;
  else if (fakeWordHits >= 2) riskScore -= 8;

  if (conspiracyHits >= 2) riskScore -= 15;
  else if (conspiracyHits === 1) riskScore -= 8;

  if (urgentHits >= 2) riskScore -= 10;
  else if (urgentHits === 1) riskScore -= 5;

  if (allCapsLines.length >= 3) riskScore -= 10;
  else if (allCapsLines.length === 1 || allCapsLines.length === 2) riskScore -= 5;

  if (exclamationDensity > 8) riskScore -= 8; // lots of !!!
  else if (exclamationDensity > 3) riskScore -= 4;

  if (isShortDramaticHeadline) riskScore -= 8;

  // Clamp 0–100
  riskScore = Math.max(0, Math.min(100, riskScore));

  // Risk label
  let riskLabel = 'Medium fake/hoax risk';
  if (riskScore >= 75) riskLabel = 'Low fake/hoax risk (text looks calmer)';
  else if (riskScore <= 45) riskLabel = 'High fake/hoax risk (very suspicious language)';

  // Update global badge
  setBadgeFromScore(riskScore);

  // ----------------- UI output -----------------

  setResultHTML(`
    <h4>Fake / Hoax Signals in Text (Real-Time)</h4>
    <ul>
      <li><b>Approximate text lines on page:</b> ${total}</li>
      <li><b>Lines containing words like fake / hoax / deepfake / edited / AI:</b> ${flagged}</li>
      <li><b>Extra fake/hoax-related words found:</b> ${fakeWordHits}</li>
      <li><b>Conspiracy-style phrases:</b> ${conspiracyHits}</li>
      <li><b>“Share now before it's gone” urgent phrases:</b> ${urgentHits}</li>
      <li><b>ALL-CAPS shouting lines:</b> ${allCapsLines.length}</li>
      <li><b>Exclamation marks per 1000 characters:</b> ${exclamationDensity.toFixed(1)}</li>
      <li><b>Short dramatic headline detected:</b> ${isShortDramaticHeadline ? 'Yes ⚠️' : 'No'}</li>
    </ul>
    <ul>
      <li><b>Text-based fake/hoax risk score:</b> ${riskScore}/100</li>
      <li><b>Verdict:</b> ${riskLabel}</li>
    </ul>
    <p><b>How to read this:</b> A high-risk score means the page uses language patterns that are common in hoaxes,
    chain messages, and viral misinformation (shouting, conspiracy lines, urgent sharing). It does <i>not</i>
    automatically mean the page is false, but you should verify the claims with Fact Checking and Cross Source tools.</p>
  `);
}

// =======================  REVERSE IMAGE VERIFICATION (REAL-TIME)  ======================= //

function runReverseGuidance() {
  const images = Array.from(document.images || []).filter(
    (img) => img.naturalWidth > 150 && img.naturalHeight > 150,
  );

  let targetImage = images[0] || null;

  // If it's YouTube, try to detect the main video thumbnail
  if (location.hostname.includes('youtube.com')) {
    const ytThumb =
      document.querySelector("meta[property='og:image']") ||
      document.querySelector("link[rel='image_src']");
    if (ytThumb && ytThumb.content) {
      targetImage = { src: ytThumb.content };
    }
  }

  if (!targetImage || !targetImage.src) {
    setResultHTML(`
      <h4>Reverse Image Verification (Real-Time)</h4>
      <p>No large images were detected on this page.</p>
      <p>You can still right-click any image manually and use “Search image with Google”.</p>
    `);
    return;
  }

  const imageUrl = targetImage.src;

  // Build real-time reverse search links (industry-standard)
  const googleLink =
    'https://www.google.com/searchbyimage?image_url=' + encodeURIComponent(imageUrl);

  const bingLink =
    'https://www.bing.com/images/search?q=imgurl:' +
    encodeURIComponent(imageUrl) +
    '&view=detailv2&iss=sbi';

  const tineyeLink = 'https://tineye.com/search?url=' + encodeURIComponent(imageUrl);

  const yandexLink =
    'https://yandex.com/images/search?rpt=imageview&url=' + encodeURIComponent(imageUrl);

  // Heuristic checks on image file name & URL (AI/fake clues)
  const fileName = imageUrl.split('/').pop().toLowerCase();
  const aiClue = /ai|generated|synthetic|fake|deepfake|midjourney|dalle|sdxl/i.test(fileName);

  const suspiciousHost = /cdn|temp|uploads|random|anon|imgur|ibb/i.test(imageUrl);

  let imageRiskScore = 60;
  if (aiClue) imageRiskScore -= 20;
  if (suspiciousHost) imageRiskScore -= 10;

  imageRiskScore = Math.max(20, Math.min(100, imageRiskScore));

  setBadgeFromScore(imageRiskScore);

  setResultHTML(`
    <h4>Reverse Image Verification (Real-Time)</h4>
    <p><b>Detected primary image:</b></p>
    <img src="${imageUrl}" style="max-width:100%; border-radius:10px; margin:6px 0;"/>

    <p><b>1-Click Reverse Search:</b></p>
    <ul>
      <li><a href="${googleLink}" target="_blank">Google Image Search</a></li>
      <li><a href="${bingLink}" target="_blank">Bing Visual Search</a></li>
      <li><a href="${yandexLink}" target="_blank">Yandex Image Search</a></li>
      <li><a href="${tineyeLink}" target="_blank">TinEye</a></li>
    </ul>

    <ul>
      <li><b>AI / synthetic filename clue:</b> ${aiClue ? 'Yes ⚠️' : 'No'}</li>
      <li><b>Suspicious hosting pattern:</b> ${suspiciousHost ? 'Yes ⚠️' : 'No'}</li>
      <li><b>Image trust estimate:</b> ${imageRiskScore}/100</li>
    </ul>

    <p><b>How to verify properly:</b></p>
    <ul>
      <li>Check if this image appears on older trustworthy websites.</li>
      <li>Compare upload dates.</li>
      <li>See if it's used in unrelated fake stories.</li>
    </ul>

    <p><b>Note:</b> Real reverse image verification requires searching global image databases.
    LogiLens gives you instant direct access to those tools in one click.</p>
  `);
}

// =======================  MISINFORMATION STYLE SIGNALS (REAL-TIME)  ======================= //

function runMisinfoSignals() {
  const { title, description } = getPageInfo();
  const bodyText = (document.body && document.body.innerText) || '';
  const fullText = `${title}\n${description}\n${bodyText}`;
  const lower = fullText.toLowerCase();

  const lines = fullText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  // Sensational / emotional words (beyond SENSATIONAL_WORDS list)
  const extraHypeWords = [
    'exposed',
    'unbelievable',
    'insane',
    'outrageous',
    'shocker',
    'mind blowing',
    'game changer',
  ];

  const authorityPhrases = [
    'everyone knows',
    'the truth they hide',
    "they don't want you to know",
    'wake up',
    'open your eyes',
    'mainstream media lies',
    'do your own research',
  ];

  const polarizingPhrases = [
    'only an idiot would',
    'only sheep believe',
    'if you disagree you are',
    'destroyed',
    'owned',
    'obliterated',
  ];

  // Count hits helper
  function countHits(list, text) {
    let count = 0;
    list.forEach((w) => {
      if (text.includes(w.toLowerCase())) count++;
    });
    return count;
  }

  const sensationalTitleHits = SENSATIONAL_WORDS.filter((w) =>
    (title || '').toLowerCase().includes(w),
  );

  const hypeHits = countHits(SENSATIONAL_WORDS.concat(extraHypeWords), lower);
  const authorityHits = countHits(authorityPhrases, lower);
  const polarizingHits = countHits(polarizingPhrases, lower);

  // ALL CAPS words and lines
  const words = fullText.split(/\s+/).filter(Boolean);
  const allCapsWords = words.filter((w) => {
    if (w.length < 4) return false;
    const hasLetter = /[A-Za-z]/.test(w);
    return hasLetter && w === w.toUpperCase();
  });

  const capsLines = lines.filter((l) => {
    if (l.length < 12) return false;
    const hasLetters = /[A-Za-z]/.test(l);
    return hasLetters && l === l.toUpperCase();
  });

  // Punctuation intensity
  const exclamations = (fullText.match(/!/g) || []).length;
  const questionMarks = (fullText.match(/\?/g) || []).length;
  const comboMarks = (fullText.match(/!\?|!\?|!!|\?\?/g) || []).length;
  const textLength = fullText.length || 1;
  const punctDensity = ((exclamations + questionMarks) / textLength) * 1000;

  // Structure: headings, paragraphs
  const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map((el) =>
    el.innerText.trim(),
  );

  const paragraphs = lines.filter((l) => l.length > 80);

  // Source-like words (good sign)
  const hasSourceWords =
    /source|sources|study|studies|report|journal|according to|data from|researchers/i.test(
      fullText,
    );

  // -------------------- BUILD MISINFO STYLE SCORE -------------------- //

  // Start slightly positive; we subtract for bad style, add for good structure
  let styleScore = 70;

  // Sensational & hype
  if (sensationalTitleHits.length >= 2) styleScore -= 10;
  else if (sensationalTitleHits.length === 1) styleScore -= 5;

  if (hypeHits >= 6) styleScore -= 12;
  else if (hypeHits >= 3) styleScore -= 8;
  else if (hypeHits >= 1) styleScore -= 4;

  // "They hide the truth" authority style
  if (authorityHits >= 2) styleScore -= 12;
  else if (authorityHits === 1) styleScore -= 8;

  // Polarizing / attacking style
  if (polarizingHits >= 2) styleScore -= 10;
  else if (polarizingHits === 1) styleScore -= 6;

  // ALL CAPS and shouting
  if (allCapsWords.length >= 10) styleScore -= 10;
  else if (allCapsWords.length >= 3) styleScore -= 6;

  if (capsLines.length >= 3) styleScore -= 8;
  else if (capsLines.length >= 1) styleScore -= 4;

  // Punctuation density
  if (punctDensity > 10) styleScore -= 8;
  else if (punctDensity > 4) styleScore -= 4;

  if (comboMarks >= 5) styleScore -= 6;
  else if (comboMarks >= 2) styleScore -= 3;

  // Structure: headings + paragraphs
  if (headings.length >= 2 && paragraphs.length >= 3) {
    styleScore += 8; // looks more like normal article
  } else if (paragraphs.length <= 1 && lines.length > 5) {
    styleScore -= 6; // wall of short hype lines
  }

  // Source-like words help a bit
  if (hasSourceWords) styleScore += 8;

  // Clamp 0–100
  styleScore = Math.max(0, Math.min(100, styleScore));

  // Verdict text
  let verdict = 'Medium misinformation style risk';
  if (styleScore >= 75) verdict = 'Low misinformation style risk (calmer, structured writing)';
  else if (styleScore <= 45)
    verdict = 'High misinformation style risk (very emotional / clickbait writing)';

  // Update main badge
  setBadgeFromScore(styleScore);

  // -------------------- UI OUTPUT -------------------- //

  setResultHTML(`
    <h4>Misinformation Style Signals (Real-Time)</h4>
    <p><b>Title:</b> ${title || 'N/A'}</p>
    <ul>
      <li><b>Sensational words in title:</b> ${
        sensationalTitleHits.length ? sensationalTitleHits.join(', ') : 'None'
      }</li>
      <li><b>Hype / emotional words in text:</b> ${hypeHits}</li>
      <li><b>"Hidden truth / they don't want you to know" phrases:</b> ${authorityHits}</li>
      <li><b>Polarizing attack phrases:</b> ${polarizingHits}</li>
      <li><b>ALL CAPS words:</b> ${allCapsWords.length}</li>
      <li><b>ALL CAPS lines:</b> ${capsLines.length}</li>
      <li><b>Exclamation + question marks per 1000 characters:</b> ${punctDensity.toFixed(1)}</li>
      <li><b>Mixed punctuation (!!, ??, !?):</b> ${comboMarks}</li>
      <li><b>Headings detected (h1–h3):</b> ${headings.length}</li>
      <li><b>Normal-length paragraphs (>80 chars):</b> ${paragraphs.length}</li>
      <li><b>Source / study / report wording:</b> ${hasSourceWords ? 'Yes ✅' : 'No ⚠️'}</li>
    </ul>
    <ul>
      <li><b>Misinformation-style score:</b> ${styleScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>
    <p><b>How to use this:</b> This does not tell you if the facts are true or false. It tells you if the <i>writing style</i>
    looks like typical misinformation: emotional, shouting, polarizing, with little structure. Combine this with Fact Checking,
    Cross Source, and Source Citation.</p>
  `);
}

// =======================  COMMUNITY DISAGREEMENT (REAL-TIME)  ======================= //

function runCommunityCheck() {
  // Try to collect likely comment/user-generated text blocks
  const possibleCommentSelectors = [
    'ytd-comment-thread-renderer #content-text', // YouTube comments
    'comment',
    '.comment',
    '.comments',
    '.reply',
    '.replies',
    "[data-testid='comment']",
    'article',
    'section',
    'div',
  ];

  let rawCommunityText = '';

  possibleCommentSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      const txt = el.innerText || '';
      if (txt.length > 40) rawCommunityText += '\n' + txt;
    });
  });

  rawCommunityText = rawCommunityText.trim();

  if (!rawCommunityText) {
    setResultHTML(`
      <h4>Community Disagreement (Real-Time)</h4>
      <p>No readable public comments or discussion text was detected on this page.</p>
      <p>This can happen if:</p>
      <ul>
        <li>Comments are disabled</li>
        <li>Comments load dynamically after scrolling</li>
        <li>The website blocks text scraping</li>
      </ul>
    `);
    setBadgeFromScore(50);
    return;
  }

  const lower = rawCommunityText.toLowerCase();

  // ❌ Disagreement & fake-claim signals
  const disputeWords = [
    'fake',
    'hoax',
    'scam',
    'lie',
    'lying',
    'not real',
    'edited',
    'ai generated',
    'deepfake',
    'misleading',
    'propaganda',
    'scripted',
  ];

  // ✅ Support / trust signals
  const supportWords = [
    'true',
    'real',
    'confirmed',
    'authentic',
    'verified',
    'correct',
    'legit',
    'trusted',
  ];

  // 🔥 Argument / fight signals
  const fightWords = [
    'idiot',
    'you are blind',
    'nonsense',
    'stupid',
    'wake up',
    'sheep',
    'brainwashed',
    'stop spreading lies',
  ];

  function countHits(words, text) {
    let count = 0;
    words.forEach((w) => {
      const regex = new RegExp(`\\b${w}\\b`, 'gi');
      const matches = text.match(regex);
      if (matches) count += matches.length;
    });
    return count;
  }

  const disputeHits = countHits(disputeWords, lower);
  const supportHits = countHits(supportWords, lower);
  const fightHits = countHits(fightWords, lower);

  const totalLines = rawCommunityText.split(/\n+/).length;

  // ------------------ COMMUNITY TRUST SCORE ------------------

  let communityScore = 60;

  if (disputeHits >= 6) communityScore -= 20;
  else if (disputeHits >= 3) communityScore -= 12;
  else if (disputeHits >= 1) communityScore -= 6;

  if (fightHits >= 5) communityScore -= 15;
  else if (fightHits >= 2) communityScore -= 8;

  if (supportHits >= 6) communityScore += 15;
  else if (supportHits >= 3) communityScore += 8;
  else if (supportHits >= 1) communityScore += 4;

  communityScore = Math.max(0, Math.min(100, communityScore));

  let verdict = 'Mixed community reaction';
  if (communityScore >= 75) verdict = 'Community largely supports authenticity';
  else if (communityScore <= 40) verdict = 'Strong community disagreement / suspicion';

  // ✅ Update badge
  setBadgeFromScore(communityScore);

  // ------------------ UI OUTPUT ------------------

  setResultHTML(`
    <h4>Community Disagreement (Real-Time)</h4>

    <ul>
      <li><b>Approximate community text lines scanned:</b> ${totalLines}</li>
      <li><b>Fake / hoax accusations:</b> ${disputeHits}</li>
      <li><b>Support / authenticity claims:</b> ${supportHits}</li>
      <li><b>Heated argument / attack phrases:</b> ${fightHits}</li>
    </ul>

    <ul>
      <li><b>Community trust score:</b> ${communityScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>

    <p><b>How to use this:</b> If many people are independently calling something “fake”, “scripted”, or “AI-generated”,
    this is a strong social warning signal. If most users say “confirmed”, “real”, or “legit”, it boosts confidence.
    Still combine this with Fact Checking, Cross Source, and Reverse Image tools for final judgment.</p>
  `);
}

/* ---------- 4. RATINGS ---------- */

function showRatingMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Ratings</span>
      <button id="logilens-back">Back</button>
    </div>
    <button class="ll-sub-item" id="ll-show-score">Show score details (real-time)</button>
    <button class="ll-sub-item" id="ll-mark-safe">Mark this as SAFE</button>
    <button class="ll-sub-item" id="ll-mark-danger">Mark this as DANGEROUS</button>
  `;
  document.getElementById('logilens-back').onclick = initMainMenu;

  // 🔹 NOW USE THE REAL-TIME DETAILS FUNCTION
  document.getElementById('ll-show-score').onclick = runRatingDetails;

  document.getElementById('ll-mark-safe').onclick = () => {
    setResultHTML(
      '<h4>Marked SAFE</h4><p>You personally judged this site or video as safe after checking the signals.</p>',
    );
    saveUserRatingForCurrentDomain('safe');
  };

  document.getElementById('ll-mark-danger').onclick = () => {
    setResultHTML(
      '<h4>Marked DANGEROUS</h4><p>You personally judged this site or video as risky or misleading.</p>',
    );
    saveUserRatingForCurrentDomain('danger');
  };
}

// =======================  RATINGS: REAL-TIME SCORE DETAILS  ======================= //

function runRatingDetails() {
  const techScore = computeSafetyScore(); // HTTPS + basic domain
  const d = analyzeDomainSignals(); // domain structure & TLD
  const cred = analyzeCredibilitySignals(); // author, length, links, etc.
  const { total, flagged } = scanPageForFlags(); // "fake / hoax / deepfake / AI" mentions
  const { title, description } = getPageInfo();

  const lowerTitle = (title || '').toLowerCase();
  const sensationalTitleHits = SENSATIONAL_WORDS.filter((w) => lowerTitle.includes(w));

  // Quick citation signals (how much this page points outside itself)
  const pageText = (description || '') + ' ' + ((document.body && document.body.innerText) || '');
  const links = Array.from(document.querySelectorAll('a[href]')).map((a) => a.href);
  const currentDomain = getDomain();
  const externalDomains = [];

  links.forEach((href) => {
    try {
      const u = new URL(href, location.href);
      if (u.hostname !== currentDomain) externalDomains.push(u.hostname.replace(/^www\./, ''));
    } catch (e) {}
  });

  const uniqueExternal = Array.from(new Set(externalDomains));

  // Basic citation score
  let citationScore = 50;
  if (uniqueExternal.length >= 5) citationScore += 20;
  else if (uniqueExternal.length >= 2) citationScore += 10;

  if (/source|reference|study|report|according to/i.test(pageText)) {
    citationScore += 10;
  }

  citationScore = Math.max(0, Math.min(100, citationScore));

  // ----------------- Build overall rating score -----------------

  // Start from average of: technical, domain, content, citations
  let overallScore = Math.round(
    (techScore + d.domainScore + cred.contentScore + citationScore) / 4,
  );

  // Penalise obviously risky signals
  if (d.usesRiskyTld) overallScore -= 5;
  if (d.isIpAddress) overallScore -= 5;
  if (d.hasManyHyphens || d.hasWeirdChars || d.looksLikePunycode) overallScore -= 5;

  if (sensationalTitleHits.length >= 2) overallScore -= 8;
  else if (sensationalTitleHits.length === 1) overallScore -= 4;

  if (flagged >= 5) overallScore -= 10;
  else if (flagged >= 2) overallScore -= 5;

  // Clamp final
  overallScore = Math.max(0, Math.min(100, overallScore));

  let verdict = 'Mixed / needs careful checking';
  if (overallScore >= 75) verdict = 'Generally trustworthy source (structurally)';
  else if (overallScore <= 45) verdict = 'Structurally risky / suspicious source';

  // Update main badge
  setBadgeFromScore(overallScore);

  setResultHTML(`
    <h4>Ratings – Source details (Real-Time)</h4>
    <p><b>Title:</b> ${title || 'N/A'}</p>
    <p><b>Domain:</b> ${getDomain()}</p>

    <p><b>Sub-scores (computed live from this page):</b></p>
    <ul>
      <li><b>Technical safety (HTTPS + basic domain):</b> ${techScore}/100</li>
      <li><b>Domain quality (TLD, length, structure):</b> ${d.domainScore}/100</li>
      <li><b>Content credibility (author, length, contact, date, links):</b> ${
        cred.contentScore
      }/100</li>
      <li><b>Citation strength (external links + source words):</b> ${citationScore}/100</li>
    </ul>

    <p><b>Extra real-time signals:</b></p>
    <ul>
      <li>Sensational words in title: ${
        sensationalTitleHits.length ? sensationalTitleHits.join(', ') : 'None'
      }</li>
      <li>Approx. text lines on page: ${total}</li>
      <li>Lines mentioning fake / hoax / deepfake / edited / AI: ${flagged}</li>
      <li>Unique external domains linked as sources: ${uniqueExternal.length}</li>
    </ul>

    <ul>
      <li><b>Overall source trust estimate:</b> ${overallScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>

    <p><b>Important:</b> All numbers above are generated in real time using this exact page:
    its protocol, domain structure, visible text, metadata and links. LogiLens does not invent
    fake scores and cannot guarantee truth – it measures how <i>responsible and transparent</i>
    the source looks.</p>
  `);
}

/* ---------- 5. FEATURE ANALYSIS (video/photo) ---------- */
/* ---------- 5. FEATURE ANALYSIS (video/photo) ---------- */

function showFeatureMenu() {
  const menu = document.getElementById('logilens-menu');
  menu.innerHTML = `
    <div id="logilens-section-title">
      <span>Feature analysis</span>
      <button id="logilens-back">Back</button>
    </div>
    <button class="ll-sub-item" id="ll-face">Face movement checker</button>
    <button class="ll-sub-item" id="ll-lips">Lip syncing clues</button>
    <button class="ll-sub-item" id="ll-light">Lighting inconsistencies</button>
  `;
  document.getElementById('logilens-back').onclick = initMainMenu;

  // ✅ REAL-TIME face movement
  document.getElementById('ll-face').onclick = runFaceMovementCheck;

  // The other two stay as “manual tips”
  document.getElementById('ll-lips').onclick = runLipSyncCheck;

  document.getElementById('ll-light').onclick = runLightingCheck;
}

// =======================  LIGHTING INCONSISTENCIES (REAL-TIME)  ======================= //

async function runLightingCheck() {
  const video =
    document.querySelector('video') ||
    document.querySelector('ytd-player video') ||
    document.querySelector('video.html5-main-video');

  if (!video) {
    setResultHTML(`
      <h4>Lighting inconsistencies – Real-Time</h4>
      <p>No video element was found on this page.</p>
      <p>Open a talking-head video (speech, interview, etc.) and try again.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  if (video.paused) {
    setResultHTML(`
      <h4>Lighting inconsistencies – Real-Time</h4>
      <p>The video is currently <b>paused</b>. Please play the video and then click
      <b>Lighting inconsistencies</b> again.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  setResultHTML(`
    <h4>Lighting inconsistencies – Real-Time</h4>
    <p>Sampling frames from this video for a few seconds to compare face brightness vs. background…</p>
    <p style="font-size:10px;color:#6b7280;">(Runs only in your browser. No frames leave your device.)</p>
  `);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const vw = video.videoWidth || 640;
  const vh = video.videoHeight || 360;

  const targetW = 200;
  const targetH = Math.round((vh / vw) * targetW) || 112;
  canvas.width = targetW;
  canvas.height = targetH;

  const faceBrightness = [];
  const bgBrightness = [];
  const globalBrightness = [];

  const faceFlicker = [];
  const bgFlicker = [];

  const SAMPLES = 35; // ~4–5 seconds
  const INTERVAL_MS = 140;

  function sleep(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  function regionAverageBrightness(img, x0, y0, w, h, step) {
    const { data, width } = img;
    let sum = 0;
    let count = 0;
    const s = step || 2;

    for (let y = y0; y < y0 + h; y += s) {
      for (let x = x0; x < x0 + w; x += s) {
        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b; // perceived brightness
        sum += lum;
        count++;
      }
    }
    if (!count) return 0;
    return sum / count; // 0–255
  }

  const faceBox = {
    x: Math.floor(targetW * 0.3),
    y: Math.floor(targetH * 0.2),
    w: Math.floor(targetW * 0.4),
    h: Math.floor(targetH * 0.5),
  };

  const cornerBoxSize = {
    w: Math.floor(targetW * 0.22),
    h: Math.floor(targetH * 0.22),
  };

  let lastFace = null;
  let lastBg = null;

  for (let i = 0; i < SAMPLES; i++) {
    if (video.paused || video.ended) break;

    try {
      ctx.drawImage(video, 0, 0, targetW, targetH);
      const frame = ctx.getImageData(0, 0, targetW, targetH);

      const fBright = regionAverageBrightness(frame, faceBox.x, faceBox.y, faceBox.w, faceBox.h, 2);

      // four corners background
      const tl = regionAverageBrightness(frame, 0, 0, cornerBoxSize.w, cornerBoxSize.h, 2);
      const tr = regionAverageBrightness(
        frame,
        targetW - cornerBoxSize.w,
        0,
        cornerBoxSize.w,
        cornerBoxSize.h,
        2,
      );
      const bl = regionAverageBrightness(
        frame,
        0,
        targetH - cornerBoxSize.h,
        cornerBoxSize.w,
        cornerBoxSize.h,
        2,
      );
      const br = regionAverageBrightness(
        frame,
        targetW - cornerBoxSize.w,
        targetH - cornerBoxSize.h,
        cornerBoxSize.w,
        cornerBoxSize.h,
        2,
      );

      const bBright = (tl + tr + bl + br) / 4;
      const gBright = regionAverageBrightness(frame, 0, 0, targetW, targetH, 4);

      faceBrightness.push(fBright);
      bgBrightness.push(bBright);
      globalBrightness.push(gBright);

      if (lastFace !== null) {
        faceFlicker.push(Math.abs(fBright - lastFace));
      }
      if (lastBg !== null) {
        bgFlicker.push(Math.abs(bBright - lastBg));
      }

      lastFace = fBright;
      lastBg = bBright;
    } catch (e) {
      console.warn('Lighting check error:', e);
      setResultHTML(`
        <h4>Lighting inconsistencies – Real-Time</h4>
        <p>This video does not allow pixel inspection (security / cross-origin restriction).</p>
        <p>You can still visually check shadows and brightness manually.</p>
      `);
      setBadgeFromScore(50);
      return;
    }

    await sleep(INTERVAL_MS);
  }

  if (faceBrightness.length < 8 || bgBrightness.length < 8) {
    setResultHTML(`
      <h4>Lighting inconsistencies – Real-Time</h4>
      <p>Not enough frames were captured (video may have paused, ended, or buffered too much).</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  function avg(arr) {
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  function std(arr) {
    const m = avg(arr);
    const v =
      arr.reduce((a, b) => {
        const d = b - m;
        return a + d * d;
      }, 0) / arr.length;
    return Math.sqrt(v);
  }

  const faceAvg = avg(faceBrightness);
  const bgAvg = avg(bgBrightness);
  const globalAvg = avg(globalBrightness);

  const faceStd = std(faceBrightness);
  const bgStd = std(bgBrightness);

  const avgDiff = Math.abs(faceAvg - bgAvg); // in brightness units
  const ratio = faceAvg / (bgAvg + 1e-6); // avoid divide by zero

  const flickerFace = avg(faceFlicker) || 0;
  const flickerBg = avg(bgFlicker) || 0;
  const flickerDiff = Math.abs(flickerFace - flickerBg);

  // ---------- Build lighting consistency score (0–100) ----------

  let lightScore = 80; // start optimistic

  // 1) Face vs background brightness level
  if (ratio > 1.8 || ratio < 0.55 || avgDiff > 85) {
    lightScore -= 30; // face totally mismatched from scene
  } else if (ratio > 1.4 || ratio < 0.7 || avgDiff > 55) {
    lightScore -= 18;
  } else if (ratio > 1.2 || ratio < 0.8 || avgDiff > 35) {
    lightScore -= 8;
  }

  // 2) Flicker difference (face flickers differently from background)
  if (flickerDiff > 25) {
    lightScore -= 18;
  } else if (flickerDiff > 12) {
    lightScore -= 10;
  } else if (flickerDiff > 6) {
    lightScore -= 4;
  }

  // 3) Extremely unstable lighting overall
  if (faceStd > 35 && bgStd < faceStd * 0.5) {
    lightScore -= 10;
  }

  lightScore = Math.max(0, Math.min(100, lightScore));

  let verdict = 'Lighting looks mostly consistent with the scene';
  if (lightScore <= 45) {
    verdict =
      'Lighting looks suspicious: face brightness/flicker does not match the rest of the scene';
  } else if (lightScore <= 70) {
    verdict = 'Some lighting mismatches detected – check carefully';
  }

  // For badge: high score = safer
  setBadgeFromScore(lightScore);

  setResultHTML(`
    <h4>Lighting inconsistencies – Real-Time</h4>
    <p>Analysed about ${faceBrightness.length} frames from this video.</p>
    <ul>
      <li><b>Average face brightness:</b> ${faceAvg.toFixed(1)} (0–255)</li>
      <li><b>Average background brightness:</b> ${bgAvg.toFixed(1)} (0–255)</li>
      <li><b>Face / background brightness ratio:</b> ${ratio.toFixed(2)}</li>
      <li><b>Average brightness difference (face − background):</b> ${avgDiff.toFixed(1)}</li>
      <li><b>Face flicker (frame-to-frame change):</b> ${flickerFace.toFixed(1)}</li>
      <li><b>Background flicker:</b> ${flickerBg.toFixed(1)}</li>
      <li><b>Flicker mismatch (face vs background):</b> ${flickerDiff.toFixed(1)}</li>
    </ul>
    <ul>
      <li><b>Lighting consistency score:</b> ${lightScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>
    <p><b>How to read this:</b></p>
    <ul>
      <li><b>High score (75–100)</b> – face and background have similar brightness and flicker patterns.</li>
      <li><b>Medium score (45–74)</b> – some mismatch; could be dramatic spotlighting or editing.</li>
      <li><b>Low score (0–44)</b> – strong mismatch: face looks lit differently or flickers separately from the scene.</li>
    </ul>
    <p><b>Reminder:</b> This is a heuristic, not proof of a deepfake.
    Combine it with Face movement, Lip syncing, Fact checking, Cross-source, and Website risk profile to make a decision.</p>
  `);
}

// =======================  LIP SYNC CHECKER (REAL-TIME)  ======================= //

async function runLipSyncCheck() {
  const video =
    document.querySelector('video') ||
    document.querySelector('ytd-player video') ||
    document.querySelector('video.html5-main-video');

  if (!video) {
    setResultHTML(`
      <h4>Lip syncing – Real-Time</h4>
      <p>No video element was found on this page.</p>
      <p>Open a page with an actual playing video (for example a speech) and try again.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  if (video.paused) {
    setResultHTML(`
      <h4>Lip syncing – Real-Time</h4>
      <p>The video is currently <b>paused</b>. Please play the video and then click
      <b>Lip syncing</b> again.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  setResultHTML(`
    <h4>Lip syncing – Real-Time</h4>
    <p>Sampling audio and mouth-area motion for a few seconds…</p>
    <p style="font-size:10px;color:#6b7280;">(Analysis runs only in your browser; no audio or video is uploaded.)</p>
  `);

  // ---- Audio analyser ----
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    setResultHTML(`
      <h4>Lip syncing – Real-Time</h4>
      <p>This browser does not support the Web Audio API needed for live audio analysis.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  let audioCtx;
  let analyser;
  try {
    audioCtx = new AudioCtx();
    const source = audioCtx.createMediaElementSource(video);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;

    const gain = audioCtx.createGain();
    gain.gain.value = 1; // keep volume unchanged

    source.connect(analyser);
    analyser.connect(gain);
    gain.connect(audioCtx.destination);
  } catch (e) {
    // Most likely CORS/security on some platforms
    console.warn('Lip sync audio error:', e);
    setResultHTML(`
      <h4>Lip syncing – Real-Time</h4>
      <p>The browser blocked detailed audio analysis for this video (security / CORS restriction).</p>
      <p>You can still use manual lip-sync checks and other LogiLens tools.</p>
    `);
    setBadgeFromScore(50);
    if (audioCtx) audioCtx.close();
    return;
  }

  const audioData = new Uint8Array(analyser.fftSize);

  // ---- Video / mouth-region analyser ----
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const vw = video.videoWidth || 640;
  const vh = video.videoHeight || 360;

  const targetW = 180;
  const targetH = Math.round((vh / vw) * targetW) || 100;
  canvas.width = targetW;
  canvas.height = targetH;

  const mouthMotion = [];
  const audioEnergy = [];

  let lastFrame = null;

  const SAMPLES = 40; // ~5 seconds at 120ms interval
  const INTERVAL_MS = 120;

  function sleep(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  function rmsFromTimeDomain(buf) {
    let sum = 0;
    for (let i = 0; i < buf.length; i++) {
      const v = (buf[i] - 128) / 128;
      sum += v * v;
    }
    return Math.sqrt(sum / buf.length);
  }

  function mouthChange(prev, curr) {
    const data1 = prev.data;
    const data2 = curr.data;
    const w = curr.width;
    const h = curr.height;

    // Use central bottom region as "mouth box"
    const boxH = Math.floor(h * 0.3); // bottom 30%
    const boxY = h - boxH;
    const boxW = Math.floor(w * 0.5); // middle 50%
    const boxX = Math.floor(w * 0.25);

    let changed = 0;
    let total = 0;

    for (let y = boxY; y < boxY + boxH; y += 2) {
      for (let x = boxX; x < boxX + boxW; x += 2) {
        const idx = (y * w + x) * 4;
        const r1 = data1[idx];
        const g1 = data1[idx + 1];
        const b1 = data1[idx + 2];

        const r2 = data2[idx];
        const g2 = data2[idx + 1];
        const b2 = data2[idx + 2];

        const diff = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
        if (diff > 35) changed++;
        total++;
      }
    }
    if (!total) return 0;
    return changed / total; // 0–1
  }

  for (let i = 0; i < SAMPLES; i++) {
    if (video.paused || video.ended) break;

    // ---- video mouth motion ----
    try {
      ctx.drawImage(video, 0, 0, targetW, targetH);
      const frame = ctx.getImageData(0, 0, targetW, targetH);
      if (lastFrame) {
        const m = mouthChange(lastFrame, frame);
        mouthMotion.push(m);
      }
      lastFrame = frame;
    } catch (e) {
      console.warn('Lip sync video error:', e);
      setResultHTML(`
        <h4>Lip syncing – Real-Time</h4>
        <p>The browser blocked pixel access for this video (security / cross-origin rule).</p>
        <p>Use manual lip-sync checks plus other LogiLens tools instead.</p>
      `);
      setBadgeFromScore(50);
      audioCtx.close();
      return;
    }

    // ---- audio energy ----
    analyser.getByteTimeDomainData(audioData);
    const energy = rmsFromTimeDomain(audioData);
    audioEnergy.push(energy);

    await sleep(INTERVAL_MS);
  }

  audioCtx.close();

  if (mouthMotion.length < 10 || audioEnergy.length < 10) {
    setResultHTML(`
      <h4>Lip syncing – Real-Time</h4>
      <p>Not enough frames/audio samples were captured (video may have paused or buffering too much).</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  // ---- Normalise & correlate ----
  function normalize(arr) {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const centered = arr.map((v) => v - mean);
    const varSum = centered.reduce((a, b) => a + b * b, 0) / arr.length;
    const std = Math.sqrt(varSum) || 1;
    return centered.map((v) => v / std);
  }

  const nMouth = normalize(mouthMotion);
  const nAudio = normalize(audioEnergy);

  const len = Math.min(nMouth.length, nAudio.length);
  let dot = 0;
  for (let i = 0; i < len; i++) {
    dot += nMouth[i] * nAudio[i];
  }
  const corr = dot / len; // -1..1

  // Map correlation to 0–100 sync score
  const syncScore = Math.round(((corr + 1) / 2) * 100); // -1 =>0, 0=>50, 1=>100

  let verdict = 'Medium / unclear lip sync';
  if (syncScore >= 70) {
    verdict = 'Good lip sync (mouth motion follows audio peaks)';
  } else if (syncScore <= 40) {
    verdict = 'Weak lip sync (audio and mouth movement do not align well)';
  }

  // For overall safety badge: better sync → a bit safer
  const badgeScore = Math.max(0, Math.min(100, syncScore));
  setBadgeFromScore(badgeScore);

  setResultHTML(`
    <h4>Lip syncing – Real-Time</h4>
    <p>Analysed about ${
      mouthMotion.length
    } frame steps and matching audio samples from this video.</p>
    <ul>
      <li><b>Correlation between audio energy and mouth motion:</b> ${corr.toFixed(
        2,
      )} (−1 to +1)</li>
      <li><b>Lip-sync score:</b> ${syncScore}/100</li>
      <li><b>Verdict:</b> ${verdict}</li>
    </ul>
    <p><b>How to read this:</b></p>
    <ul>
      <li><b>High score (70–100)</b> – when sound gets louder, the mouth area moves more at the same time.</li>
      <li><b>Medium score (40–69)</b> – unclear; might be fine or affected by background music / cuts.</li>
      <li><b>Low score (0–39)</b> – audio volume changes do not match mouth motion; check carefully.</li>
    </ul>
    <p><b>Limitations:</b> Background music, off-screen narration, or fast editing can reduce this score even for real videos.
    This is a real-time heuristic, not a perfect truth detector. Combine it with Face movement, Lighting, and Source checks.</p>
  `);
}

// =======================  FACE MOVEMENT CHECKER (REAL-TIME)  ======================= //

async function runFaceMovementCheck() {
  const video =
    document.querySelector('video') ||
    document.querySelector('ytd-player video') ||
    document.querySelector('video.html5-main-video');

  if (!video) {
    setResultHTML(`
      <h4>Face movement checker</h4>
      <p>No video element was found on this page.</p>
      <p>Open a page with an actual playing video (e.g. a YouTube speech) and try again.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  if (video.paused) {
    setResultHTML(`
      <h4>Face movement checker</h4>
      <p>The video is currently <b>paused</b>. Please play the video and then click
      <b>Face movement checker</b> again for real-time analysis.</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  setResultHTML(`
    <h4>Face movement checker</h4>
    <p>Sampling frames from this video for a few seconds to estimate how much the face region moves…</p>
    <p style="font-size:10px;color:#6b7280;">(This uses only your browser. No frames are sent to any server.)</p>
  `);

  // Small off-screen canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const vw = video.videoWidth || 640;
  const vh = video.videoHeight || 360;

  // Use a reduced resolution for speed
  const targetW = 160;
  const targetH = Math.round((vh / vw) * targetW) || 90;

  canvas.width = targetW;
  canvas.height = targetH;

  let lastFrame = null;
  const movementRatios = [];

  const SAMPLES = 25; // number of snapshots
  const INTERVAL_MS = 160; // ~4 seconds total

  function sleep(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  for (let i = 0; i < SAMPLES; i++) {
    if (video.paused || video.ended) break;

    try {
      ctx.drawImage(video, 0, 0, targetW, targetH);
      const frame = ctx.getImageData(0, 0, targetW, targetH);

      if (lastFrame) {
        // Compare current frame to previous one
        const changed = compareFramesQuick(lastFrame, frame);
        movementRatios.push(changed);
      }

      lastFrame = frame;
    } catch (e) {
      // Cross-origin protection (e.g. some embedded players)
      setResultHTML(`
        <h4>Face movement checker</h4>
        <p>The browser blocks pixel analysis for this video (security / cross-origin restriction).</p>
        <p>You can still use the manual checks and other LogiLens tools.</p>
      `);
      setBadgeFromScore(50);
      return;
    }

    await sleep(INTERVAL_MS);
  }

  if (!movementRatios.length) {
    setResultHTML(`
      <h4>Face movement checker</h4>
      <p>Not enough frames were captured (video may have paused or ended).</p>
    `);
    setBadgeFromScore(50);
    return;
  }

  // Average ratio of changed pixels between frames
  const avgChange = movementRatios.reduce((a, b) => a + b, 0) / movementRatios.length;

  // Map 0–1 ratio -> 0–100 “movement score”
  let movementScore = Math.round(avgChange * 200); // scale up a bit
  if (movementScore > 100) movementScore = 100;
  if (movementScore < 0) movementScore = 0;

  let verdict = 'Medium movement (looks normal)';
  if (movementScore <= 20) verdict = 'Very low movement (face seems unusually static)';
  else if (movementScore >= 60) verdict = 'High movement (lots of motion in the frame)';

  // For face movement: low motion == more suspicious → invert for badge
  const badgeScore = 100 - movementScore;
  setBadgeFromScore(badgeScore);

  setResultHTML(`
    <h4>Face movement checker – Real-Time</h4>
    <p>Based on ${movementRatios.length} frame comparisons from this video.</p>
    <ul>
      <li><b>Average pixel-change ratio between frames:</b> ${(avgChange * 100).toFixed(1)}%</li>
      <li><b>Movement score:</b> ${movementScore}/100</li>
      <li><b>Interpretation:</b> ${verdict}</li>
    </ul>
    <p><b>How to read this:</b></p>
    <ul>
      <li><b>Very low movement</b> – the face region and background barely move;
        if the person is speaking, this can be a warning sign.</li>
      <li><b>Medium movement</b> – normal level of motion for a talking person.</li>
      <li><b>High movement</b> – the camera / body is moving a lot (not automatically bad).</li>
    </ul>
    <p><b>Important:</b> This is <i>not</i> a perfect deepfake detector. It only measures how much the
    pixels change over time. Use it together with Lip syncing, Lighting, Fact checking, and Website risk profile.</p>
  `);
}

/**
 * Compare two ImageData frames quickly.
 * Returns ratio 0–1 : fraction of sampled pixels that changed a lot.
 */
function compareFramesQuick(prev, curr) {
  const data1 = prev.data;
  const data2 = curr.data;
  const len = Math.min(data1.length, data2.length);

  let changed = 0;
  let total = 0;

  // Sample every 8th pixel to keep it light
  for (let i = 0; i < len; i += 32) {
    const r1 = data1[i];
    const g1 = data1[i + 1];
    const b1 = data1[i + 2];

    const r2 = data2[i];
    const g2 = data2[i + 1];
    const b2 = data2[i + 2];

    const diff = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
    if (diff > 45) changed++; // significant change
    total++;
  }

  if (!total) return 0;
  return changed / total; // 0 = no motion, 1 = everything changed
}

/* =======================  START EXTENSION  ======================= */

(function startLogiLens() {
  // run on every http/https page
  createPanel();
})();
