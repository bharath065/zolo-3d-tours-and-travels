import { VISA_COUNTRIES, FOREX_RATES_INR, LEGAL_PAGES } from '../data/ecosystem.js';
import { store } from '../core/store.js';
import { showToast, bindTiltCards } from '../ui/effects.js';

export function renderVisaView(container, { onEnquireVisa }) {
  let query = '';
  const paint = () => {
    const list = VISA_COUNTRIES.filter((v) => !query || v.country.toLowerCase().includes(query.toLowerCase()));
    container.innerHTML = `
      <div class="demo-banner">
        <span>FRESHNESS NOTICE</span>
        <p>Visa requirements, fees, and timelines change frequently. All notes below are illustrative guidance — verify against official embassies before booking.</p>
      </div>
      <div class="filter-toolbar">
        <input class="toolbar-search" id="visa-search" placeholder="Search country (Schengen, Japan, UAE, Thailand, UK…)" value="${query}" />
      </div>
      <div class="cards-grid-3d">
        ${list.map((v) => `
          <article class="info-panel tilt-3d" data-tilt="7">
            <span class="section-index">${v.category}</span>
            <h4 style="margin-top:6px;">${v.country}</h4>
            <p style="margin-bottom:10px;font-size:12.5px;color:var(--accent);">Processing: ${v.processing} · Fee: ${v.feeNote}</p>
            <ul style="margin-bottom:14px;">${v.docs.map((d) => `<li>• ${d}</li>`).join('')}</ul>
            <p style="font-size:12px;margin-bottom:14px;">${v.note}</p>
            <button type="button" class="primary-pill-btn full-width" style="height:38px;" data-visa-enq="${v.country}">Enquire for ${v.country}</button>
          </article>
        `).join('')}
      </div>
    `;
    container.querySelector('#visa-search')?.addEventListener('input', (e) => { query = e.target.value; paint(); });
    container.querySelectorAll('[data-visa-enq]').forEach((b) =>
      b.addEventListener('click', () => onEnquireVisa?.(b.dataset.visaEnq))
    );
    bindTiltCards(container);
  };
  paint();
}

export function renderForexView(container) {
  let code = 'USD';
  let inrAmount = 50000;
  const paint = () => {
    const rate = FOREX_RATES_INR.find((r) => r.code === code) || FOREX_RATES_INR[0];
    const divisor = code === 'JPY' ? rate.sell / 100 : code === 'IDR' ? rate.sell / 1000 : rate.sell;
    const converted = (inrAmount / divisor).toFixed(2);
    container.innerHTML = `
      <div class="demo-banner">
        <span>ILLUSTRATIVE RATES</span>
        <p>Sample forex buy/sell rates are static demo figures — NOT live interbank market rates. Contact our desk for a confirmed quote.</p>
      </div>
      <div class="info-columns-2" style="margin-bottom:26px;">
        <div class="info-panel">
          <h4>INR Currency Converter</h4>
          <div class="form-row-2" style="margin-bottom:14px;">
            <label class="field"><span>INR Amount</span><input id="fx-amt" type="number" min="100" value="${inrAmount}" /></label>
            <label class="field"><span>Target Currency</span>
              <select id="fx-code">${FOREX_RATES_INR.map((r) => `<option value="${r.code}" ${r.code === code ? 'selected' : ''}>${r.code} — ${r.name}</option>`).join('')}</select>
            </label>
          </div>
          <div class="selected-readout" style="font-size:20px;font-weight:600;padding:16px;">
            ₹${Number(inrAmount).toLocaleString('en-IN')} ≈ ${converted} ${code} <small style="display:block;font-size:11px;color:var(--muted);">Illustrative sell rate</small>
          </div>
        </div>
        <div class="info-panel">
          <h4>Forex Card &amp; Cash Enquiry</h4>
          <p style="margin-bottom:14px;">Request multi-currency travel cards, foreign currency notes, or international wire guidance for your upcoming trip.</p>
          <form id="fx-form" class="booking-form">
            <input name="email" type="email" required placeholder="Your email for forex quote" class="toolbar-search" />
            <button type="submit" class="primary-pill-btn full-width" style="height:40px;">Request Forex Callback (Demo)</button>
          </form>
        </div>
      </div>
      <div class="data-table-wrap">
        <table class="zolo-table">
          <thead><tr><th>Currency</th><th>Name</th><th>Sample Buy (INR)</th><th>Sample Sell (INR)</th></tr></thead>
          <tbody>
            ${FOREX_RATES_INR.map((r) => `<tr><td><strong>${r.code}</strong></td><td>${r.name}</td><td>₹${r.buy.toFixed(2)}</td><td style="color:var(--accent);">₹${r.sell.toFixed(2)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
    container.querySelector('#fx-amt')?.addEventListener('change', (e) => { inrAmount = Number(e.target.value) || 0; paint(); });
    container.querySelector('#fx-code')?.addEventListener('change', (e) => { code = e.target.value; paint(); });
    container.querySelector('#fx-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Forex enquiry recorded locally (demo mode)');
    });
  };
  paint();
}

export function renderOffersView(container, { onBrowsePackages }) {
  const offers = store.get().offers.filter((o) => o.active);
  container.innerHTML = `
    <div class="demo-banner">
      <span>SAMPLE PROMOTIONS</span>
      <p>Use these promo codes inside the 4-stage Booking Review screen to preview live demo discounts.</p>
    </div>
    <div class="cards-grid-3d">
      ${offers.map((o) => `
        <article class="pkg-card-3d tilt-3d" data-tilt="8">
          <div class="pkg-top"><span class="pkg-tier">${o.category}</span><span class="pkg-badge">${o.discountLabel}</span></div>
          <h3 style="font-size:32px;">${o.title}</h3>
          <p class="pkg-sub">${o.desc}</p>
          <div class="coupon-pill-row">
            <code>${o.code}</code>
            <button type="button" class="link-pill" data-copy="${o.code}">Copy Code</button>
          </div>
          <p style="font-size:11.5px;color:var(--muted);margin:10px 0 18px;">Valid until ${o.validUntil} · ${o.terms}</p>
          <button type="button" class="primary-pill-btn full-width" style="height:40px;" data-go-pkg="${o.category}">Browse ${o.category}</button>
        </article>
      `).join('')}
    </div>
  `;
  container.querySelectorAll('[data-copy]').forEach((b) =>
    b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copy).catch(() => {});
      showToast(`Copied coupon code ${b.dataset.copy}`);
    })
  );
  container.querySelectorAll('[data-go-pkg]').forEach((b) =>
    b.addEventListener('click', () => onBrowsePackages?.(b.dataset.goPkg))
  );
  bindTiltCards(container);
}

export function renderBlogView(container, slug = null, { onOpenPost }) {
  const blogs = store.get().blogs;
  if (slug) {
    const post = blogs.find((b) => b.slug === slug);
    if (!post) {
      container.innerHTML = `<div class="search-empty"><strong>Article not found</strong><button class="link-pill" id="bl-back">← All Articles</button></div>`;
      container.querySelector('#bl-back')?.addEventListener('click', () => onOpenPost?.(null));
      return;
    }
    container.innerHTML = `
      <button type="button" class="link-pill" id="bl-back" style="margin-bottom:20px;">← All Articles</button>
      <article class="blog-article-card">
        <img src="${post.image}" alt="${post.title}" class="blog-hero-img" />
        <div class="blog-article-body">
          <span class="section-index">${post.category} · ${post.date} · ${post.readTime}</span>
          <h2>${post.title}</h2>
          <p class="ts-sub">By ${post.author}</p>
          <div class="blog-copy">${post.body.split('\n\n').map((p) => `<p>${p}</p>`).join('')}</div>
          <button type="button" class="ghost-pill-btn" id="bl-share">Copy Share Link</button>
        </div>
      </article>
    `;
    container.querySelector('#bl-back')?.addEventListener('click', () => onOpenPost?.(null));
    container.querySelector('#bl-share')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
      showToast('Article link copied');
    });
    return;
  }

  container.innerHTML = `
    <div class="journal-grid">
      ${blogs.map((b) => `
        <button type="button" class="journal-card tilt-3d" data-tilt="7" data-slug="${b.slug}">
          <img src="${b.image}" alt="${b.title}" loading="lazy" />
          <div class="journal-body"><span>${b.category} · ${b.readTime}</span><h4>${b.title}</h4><p>${b.excerpt}</p></div>
        </button>
      `).join('')}
    </div>
  `;
  container.querySelectorAll('[data-slug]').forEach((btn) =>
    btn.addEventListener('click', () => onOpenPost?.(btn.dataset.slug))
  );
  bindTiltCards(container);
}

export function renderLegalView(container, path) {
  const doc = LEGAL_PAGES[path] || LEGAL_PAGES['/privacy-policy'];
  container.innerHTML = `
    <div class="info-panel">
      <div class="demo-banner"><span>LEGAL TEMPLATE</span><p>${doc.summary}</p></div>
      <h3 style="font-family:var(--font-display);font-size:44px;margin:0 0 18px;font-weight:400;">${doc.title}</h3>
      ${doc.sections.map((s) => `<div style="margin-bottom:18px;"><h4 style="font-size:20px;margin:0 0 6px;">${s.h}</h4><p>${s.p}</p></div>`).join('')}
    </div>
  `;
}
