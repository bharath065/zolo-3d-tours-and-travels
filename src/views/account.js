import { store } from '../core/store.js';
import { DESTINATIONS } from '../data/destinations.js';
import { formatMoney, CURRENCIES, LANGUAGES } from '../data/i18n.js';
import { generateBookingPDF } from '../utils/export.js';
import { showToast, bindTiltCards } from '../ui/effects.js';

export function renderAuthView(container, mode = 'login', { onSuccess, onSwitchMode }) {
  let showPwd = false;
  const paint = () => {
    container.innerHTML = `
      <div class="auth-center-wrap">
        <div class="planner-card auth-card">
          <div class="demo-banner" style="margin-bottom:16px;">
            <span>DEMO AUTH</span>
            <p>Simulated frontend sign-in persisted in localStorage. Real authentication &amp; OTP require a backend server.</p>
          </div>
          <div class="drawer-eyebrow">${mode === 'login' ? 'CUSTOMER ACCESS' : 'NEW TRAVELER ACCOUNT'}</div>
          <h3 style="font-family:var(--font-display);font-size:44px;font-weight:400;margin:6px 0 18px;">${mode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
          <form id="auth-form" class="booking-form">
            ${mode === 'register' ? `
              <div class="form-row-2">
                <label class="field"><span>First Name *</span><input name="first" required placeholder="Bharath" /></label>
                <label class="field"><span>Last Name *</span><input name="last" required placeholder="V" /></label>
              </div>
              <label class="field"><span>Phone</span><input name="phone" placeholder="+91 98765 43210" /></label>
            ` : ''}
            <label class="field"><span>Email *</span><input name="email" type="email" required placeholder="you@domain.com" /></label>
            <label class="field"><span>Password *</span>
              <div style="display:flex;gap:8px;">
                <input name="pwd" type="${showPwd ? 'text' : 'password'}" required placeholder="••••••••" style="flex:1;" />
                <button type="button" class="ghost-pill-btn" id="auth-eye" style="height:44px;padding:0 14px;">${showPwd ? 'Hide' : 'Show'}</button>
              </div>
            </label>
            ${mode === 'register' ? `<label class="inline-check"><input type="checkbox" required /> I acknowledge this is a demo frontend account.</label>` : `
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                <label class="inline-check"><input type="checkbox" checked /> Remember me</label>
                <button type="button" class="link-btn" id="auth-otp-btn">Demo OTP Login</button>
              </div>
            `}
            <button type="submit" class="primary-pill-btn full-width">${mode === 'login' ? 'Sign In (Demo)' : 'Register & Enter Dashboard'}</button>
          </form>
          <p class="ts-sub" style="text-align:center;margin-top:16px;">
            ${mode === 'login' ? `New to Zolo? <button type="button" class="link-btn" id="auth-switch">Create account</button>` : `Already registered? <button type="button" class="link-btn" id="auth-switch">Sign in</button>`}
          </p>
        </div>
      </div>
    `;
    container.querySelector('#auth-eye')?.addEventListener('click', () => { showPwd = !showPwd; paint(); });
    container.querySelector('#auth-switch')?.addEventListener('click', () => onSwitchMode?.(mode === 'login' ? 'register' : 'login'));
    container.querySelector('#auth-otp-btn')?.addEventListener('click', () => {
      store.setUser({ name: 'Demo Traveler', email: 'traveler.demo@example.com', role: 'customer', phone: 'Configurable', city: 'Chennai', prefs: ['Beach', 'Luxury'] });
      showToast('Signed in via simulated OTP');
      onSuccess?.();
    });
    container.querySelector('#auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get('email') || '').trim();
      const name = mode === 'register' ? `${fd.get('first')} ${fd.get('last')}`.trim() : email.split('@')[0];
      store.setUser({
        name: name || 'Demo Traveler',
        email,
        role: 'customer',
        phone: String(fd.get('phone') || 'Configurable'),
        city: 'Chennai',
        prefs: ['Luxury', 'Mountains'],
      });
      showToast(`Welcome, ${name}`);
      onSuccess?.();
    });
  };
  paint();
}

export function renderCustomerDashboard(container, activeTab = 'overview', { onTabChange, onOpenDest, onOpenPkg, onLogout, onOpenPlanner, onOpenLogin }) {
  const s = store.get();
  if (!s.user) {
    container.innerHTML = `
      <div class="info-panel" style="text-align:center;padding:42px;">
        <h3>Demo Customer Portal</h3>
        <p style="margin:10px 0 22px;">Sign in with any email (or quick Demo OTP) to manage your sample bookings, PDF tickets, wishlist, profile, and settings.</p>
        <button type="button" class="primary-pill-btn" id="dash-go-login">Sign In / Register →</button>
      </div>
    `;
    container.querySelector('#dash-go-login')?.addEventListener('click', () => onOpenLogin?.());
    return;
  }

  let bookingFilter = 'All';
  const money = (usd) => formatMoney(usd, store.get().currency);

  const paint = () => {
    const st = store.get();
    const tabs = [
      ['overview', 'Overview'],
      ['bookings', 'My Bookings'],
      ['wishlist', 'Wishlist'],
      ['profile', 'Profile'],
      ['support', 'Support'],
      ['settings', 'Settings'],
    ];

    let bodyHTML = '';
    if (activeTab === 'overview') {
      bodyHTML = `
        <div class="stats-row-4">
          <div class="stat-card"><strong>${st.bookings.length}</strong><small>Total Bookings (Demo)</small></div>
          <div class="stat-card"><strong>${st.wishlist.length}</strong><small>Saved Wishlist</small></div>
          <div class="stat-card"><strong>${st.enquiries.length}</strong><small>Open Enquiries</small></div>
          <div class="stat-card"><strong>${st.currency}</strong><small>Active Currency</small></div>
        </div>
        <div class="info-panel" style="margin-top:20px;">
          <h4>Recent Bookings &amp; Trips</h4>
          <div class="data-table-wrap">
            <table class="zolo-table">
              <thead><tr><th>Ref</th><th>Trip</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                ${st.bookings.slice(0, 4).map((b) => `<tr><td><code>${b.ref}</code></td><td>${b.title}</td><td>${b.departDate}</td><td>${money(b.totalAmount)}</td><td><span class="status-pill">${b.status}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === 'bookings') {
      const filters = ['All', 'Confirmed (Demo)', 'Pending', 'Completed', 'Cancellation Requested', 'Recovery Required'];
      const list = bookingFilter === 'All' ? st.bookings : st.bookings.filter((b) => b.status === bookingFilter);
      bodyHTML = `
        <div class="filter-row" style="margin-bottom:16px;">
          ${filters.map((f) => `<button type="button" class="filter-pill ${bookingFilter === f ? 'active' : ''}" data-bf="${f}">${f}</button>`).join('')}
        </div>
        <div class="ts-list">
          ${list.map((b) => `
            <article class="info-panel">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                <div>
                  <span class="section-index">${b.ref} · ${b.serviceType}</span>
                  <h4 style="margin:6px 0 4px;">${b.title}</h4>
                  <p>${b.route} · ${b.departDate}${b.returnDate ? ` → ${b.returnDate}` : ''} · ${b.partySummary}</p>
                  ${b.seatSelection ? `<p class="ts-sub">Seats: ${b.seatSelection} (${b.boardingPoint})</p>` : ''}
                </div>
                <div style="text-align:right;">
                  <strong style="font-size:24px;display:block;">${money(b.totalAmount)}</strong>
                  <span class="status-pill">${b.status}</span>
                </div>
              </div>
              <div class="dest-cta-row" style="margin-top:14px;">
                <button type="button" class="ghost-pill-btn" style="height:36px;padding:0 14px;" data-pdf="ticket:${b.ref}">Ticket PDF</button>
                <button type="button" class="ghost-pill-btn" style="height:36px;padding:0 14px;" data-pdf="voucher:${b.ref}">Voucher PDF</button>
                <button type="button" class="ghost-pill-btn" style="height:36px;padding:0 14px;" data-pdf="invoice:${b.ref}">Invoice PDF</button>
                ${b.status !== 'Cancellation Requested' ? `<button type="button" class="clear-filters-btn" data-cancel="${b.ref}">Request Cancellation</button>` : ''}
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else if (activeTab === 'wishlist') {
      if (!st.wishlist.length) {
        bodyHTML = `<div class="search-empty"><strong>No saved destinations or packages yet</strong><p>Save items using the heart button across the app.</p></div>`;
      } else {
        bodyHTML = `<div class="cards-grid-3d">${st.wishlist.map((w) => {
          const item = w.type === 'pkg' ? st.packages.find((p) => p.id === w.id) : DESTINATIONS.find((d) => d.id === w.id);
          if (!item) return '';
          return `
            <article class="dest-card-3d">
              <div class="dest-card-media"><img src="${w.type === 'pkg' ? item.image : item.cardImage}" alt="" /></div>
              <div class="dest-card-body">
                <h3>${w.type === 'pkg' ? item.title : item.name}</h3>
                <div class="dest-card-actions">
                  <button type="button" class="card-btn card-btn--primary" data-wl-go="${w.type}:${w.id}">Open</button>
                  <button type="button" class="card-btn card-btn--ghost" data-wl-rm="${w.type}:${w.id}">Remove</button>
                </div>
              </div>
            </article>`;
        }).join('')}</div>`;
      }
    } else if (activeTab === 'profile') {
      const prefs = ['Beach', 'Mountains', 'Heritage', 'Adventure', 'Luxury', 'Budget'];
      bodyHTML = `
        <form id="prof-form" class="planner-card booking-form">
          <div class="form-row-2">
            <label class="field"><span>Full Name</span><input name="name" value="${st.user.name || ''}" /></label>
            <label class="field"><span>Email</span><input name="email" type="email" value="${st.user.email || ''}" /></label>
            <label class="field"><span>Phone</span><input name="phone" value="${st.user.phone || ''}" /></label>
            <label class="field"><span>Home City</span><input name="city" value="${st.user.city || ''}" /></label>
          </div>
          <div class="field"><span>Travel Preferences</span>
            <div class="filter-row">${prefs.map((p) => `<label class="inline-check-pill"><input type="checkbox" name="prefs" value="${p}" ${(st.user.prefs || []).includes(p) ? 'checked' : ''} /> ${p}</label>`).join('')}</div>
          </div>
          <button type="submit" class="primary-pill-btn">Save Profile Locally</button>
        </form>
      `;
    } else if (activeTab === 'support') {
      bodyHTML = `
        <div class="info-columns-2">
          <div class="info-panel">
            <h4>24/7 Support Desk (Demo)</h4>
            <p style="margin-bottom:14px;">Submit an enquiry regarding booking changes, cancellations, visa documents, or custom itineraries.</p>
            <button type="button" class="primary-pill-btn" id="dash-open-planner">Launch Custom Trip Planner</button>
          </div>
          <form id="dash-sup-form" class="info-panel booking-form">
            <label class="field"><span>Topic</span><input name="topic" required placeholder="Booking Ref / Question" /></label>
            <label class="field"><span>Message</span><textarea name="msg" required rows="3" placeholder="How can we help?"></textarea></label>
            <button type="submit" class="primary-pill-btn">Submit Support Ticket (Demo)</button>
          </form>
        </div>
      `;
    } else if (activeTab === 'settings') {
      bodyHTML = `
        <div class="planner-card booking-form">
          <div class="form-row-2">
            <label class="field"><span>Display Currency</span>
              <select id="dash-cur">${Object.entries(CURRENCIES).map(([k, v]) => `<option value="${k}" ${st.currency === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select>
            </label>
            <label class="field"><span>Interface Language</span>
              <select id="dash-lang">${Object.entries(LANGUAGES).map(([k, v]) => `<option value="${k}" ${st.language === k ? 'selected' : ''}>${v.name} (${v.label})</option>`).join('')}</select>
            </label>
          </div>
          <p class="ts-sub">Currency conversions and authentication are frontend demo settings stored in your browser.</p>
          <button type="button" class="ghost-pill-btn" id="dash-logout">Sign Out (Demo)</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="portal-shell">
        <aside class="portal-sidebar">
          <div class="portal-user-chip">
            <strong>${st.user.name}</strong>
            <small>${st.user.email}</small>
          </div>
          ${tabs.map(([id, label]) => `<button type="button" class="sidebar-btn ${activeTab === id ? 'active' : ''}" data-dtab="${id}">${label}</button>`).join('')}
          <button type="button" class="sidebar-btn sidebar-btn--muted" id="sb-logout">Sign Out</button>
        </aside>
        <div class="portal-main">${bodyHTML}</div>
      </div>
    `;

    container.querySelectorAll('[data-dtab]').forEach((b) => b.addEventListener('click', () => onTabChange?.(b.dataset.dtab)));
    container.querySelector('#sb-logout')?.addEventListener('click', () => { store.logout(); showToast('Signed out'); onLogout?.(); });
    container.querySelector('#dash-logout')?.addEventListener('click', () => { store.logout(); showToast('Signed out'); onLogout?.(); });
    container.querySelectorAll('[data-bf]').forEach((b) => b.addEventListener('click', () => { bookingFilter = b.dataset.bf; paint(); }));
    container.querySelectorAll('[data-pdf]').forEach((b) => b.addEventListener('click', () => {
      const [docType, ref] = b.dataset.pdf.split(':');
      const bk = store.get().bookings.find((x) => x.ref === ref);
      if (bk) generateBookingPDF(bk, docType, store.get().currency);
    }));
    container.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => {
      store.updateBookingStatus(b.dataset.cancel, 'Cancellation Requested');
      showToast('Cancellation request recorded (demo)');
      paint();
    }));
    container.querySelectorAll('[data-wl-go]').forEach((b) => b.addEventListener('click', () => {
      const [type, id] = b.dataset.wlGo.split(':');
      if (type === 'pkg') onOpenPkg?.(id); else onOpenDest?.(id);
    }));
    container.querySelectorAll('[data-wl-rm]').forEach((b) => b.addEventListener('click', () => {
      const [type, id] = b.dataset.wlRm.split(':');
      store.toggleWishlist(type, id); paint();
    }));
    container.querySelector('#prof-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.update((draft) => {
        draft.user = { ...draft.user, name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), city: fd.get('city'), prefs: fd.getAll('prefs') };
      });
      showToast('Profile saved locally');
      paint();
    });
    container.querySelector('#dash-sup-form')?.addEventListener('submit', (e) => {
      e.preventDefault(); e.target.reset(); showToast('Support ticket recorded locally (demo)');
    });
    container.querySelector('#dash-open-planner')?.addEventListener('click', () => onOpenPlanner?.());
    container.querySelector('#dash-cur')?.addEventListener('change', (e) => { store.setCurrency(e.target.value); paint(); });
    container.querySelector('#dash-lang')?.addEventListener('change', (e) => { store.setLanguage(e.target.value); paint(); });
    bindTiltCards(container);
  };

  paint();
}
