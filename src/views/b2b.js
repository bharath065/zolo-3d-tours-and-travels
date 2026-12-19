import { store } from '../core/store.js';
import { formatMoney } from '../data/i18n.js';
import { downloadCSV } from '../utils/export.js';
import { showToast } from '../ui/effects.js';

export function renderB2BLogin(container, { onSuccess }) {
  container.innerHTML = `
    <div class="auth-center-wrap">
      <div class="planner-card auth-card">
        <div class="demo-banner" style="margin-bottom:16px;"><span>B2B DEMO</span><p>Partner portal demonstration. No real agent credentials or backend auth required.</p></div>
        <div class="drawer-eyebrow">TRAVEL PARTNER PORTAL</div>
        <h3 style="font-family:var(--font-display);font-size:44px;font-weight:400;margin:6px 0 18px;">Agent Sign In</h3>
        <form id="b2b-login-form" class="booking-form">
          <label class="field"><span>Agent Email</span><input name="email" type="email" required value="partner@example.com" /></label>
          <label class="field"><span>Password</span><input name="pwd" type="password" required value="demo1234" /></label>
          <button type="submit" class="primary-pill-btn full-width">Enter B2B Agent Portal</button>
        </form>
      </div>
    </div>
  `;
  container.querySelector('#b2b-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    store.setUser({ name: 'Partner Horizon Travels', email: 'partner@example.com', role: 'agent' });
    showToast('Entered B2B Portal (Demo)');
    onSuccess?.();
  });
}

export function renderB2BPortal(container, activeTab = 'overview', { onTabChange }) {
  let search = '';
  let statusFilter = 'All';
  let commissionMonth = 'All';
  const money = (usd) => formatMoney(usd, store.get().currency);

  const paint = () => {
    const s = store.get();
    const tabs = [
      ['overview', 'Dashboard'],
      ['bookings', 'Agent Bookings'],
      ['markup', 'Markup Rules'],
      ['commissions', 'Commissions'],
      ['sub-agents', 'Sub-Agents'],
      ['settings', 'Settings'],
    ];

    const totalRev = s.bookings.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
    const totalComm = Math.round(totalRev * 0.08);
    let bodyHTML = '';

    if (activeTab === 'overview') {
      bodyHTML = `
        <div class="stats-row-4">
          <div class="stat-card"><strong>${s.bookings.length}</strong><small>Total Bookings</small></div>
          <div class="stat-card"><strong>${money(totalRev)}</strong><small>Demo Volume</small></div>
          <div class="stat-card"><strong>${money(totalComm)}</strong><small>Est. Commission (8%)</small></div>
          <div class="stat-card"><strong>${s.subAgents.length}</strong><small>Sub-Agents</small></div>
        </div>
        <div class="info-panel" style="margin-top:20px;">
          <h4>Recent Agent Bookings</h4>
          <div class="data-table-wrap">
            <table class="zolo-table">
              <thead><tr><th>Ref</th><th>Traveler</th><th>Service</th><th>Amount</th><th>Commission</th><th>Status</th></tr></thead>
              <tbody>
                ${s.bookings.map((b) => `<tr><td><code>${b.ref}</code></td><td>${b.travelerName}</td><td>${b.title}</td><td>${money(b.totalAmount)}</td><td style="color:var(--accent);">${money(Math.round(b.totalAmount * 0.08))}</td><td><span class="status-pill">${b.status}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === 'bookings') {
      const list = s.bookings.filter((b) => {
        if (statusFilter !== 'All' && b.status !== statusFilter) return false;
        if (search && !`${b.ref} ${b.travelerName} ${b.title} ${b.destination}`.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      });
      bodyHTML = `
        <div class="filter-toolbar">
          <input class="toolbar-search" id="b2b-bk-search" placeholder="Search ref, traveler, package…" value="${search}" />
          <select class="toolbar-select" id="b2b-bk-status">
            ${['All', 'Confirmed (Demo)', 'Pending', 'Completed', 'Cancellation Requested', 'Recovery Required'].map((st) => `<option ${statusFilter === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
          <button type="button" class="primary-pill-btn" style="height:40px;" id="b2b-csv-btn">Export CSV ↓</button>
        </div>
        <div class="data-table-wrap">
          <table class="zolo-table">
            <thead><tr><th>Ref</th><th>Customer</th><th>Package</th><th>Travel Date</th><th>Pax</th><th>Amount</th><th>Comm.</th><th>Status</th></tr></thead>
            <tbody>
              ${list.map((b) => `<tr><td><code>${b.ref}</code></td><td>${b.travelerName}</td><td>${b.title}</td><td>${b.departDate}</td><td>${b.passengers || 1}</td><td>${money(b.totalAmount)}</td><td style="color:var(--accent);">${money(Math.round(b.totalAmount * 0.08))}</td><td><span class="status-pill">${b.status}</span></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === 'markup') {
      const sampleBaseUSD = 2000;
      bodyHTML = `
        <div class="info-panel" style="margin-bottom:18px;">
          <h4>Illustrative Quotation Preview</h4>
          <p>Sample International Package Net Rate: <strong>${money(sampleBaseUSD)}</strong> + Active Markup (<strong>${money(store.computeMarkupAmount('International', sampleBaseUSD))}</strong>) = <strong style="color:var(--accent);">${money(sampleBaseUSD + store.computeMarkupAmount('International', sampleBaseUSD))}</strong> Client Quote</p>
        </div>
        <div class="data-table-wrap" style="margin-bottom:18px;">
          <table class="zolo-table">
            <thead><tr><th>Category</th><th>Type</th><th>Value</th><th>Active</th><th>Edit</th></tr></thead>
            <tbody>
              ${s.markupRules.map((r) => `
                <tr>
                  <td><strong>${r.category}</strong></td>
                  <td>${r.type === 'percent' ? 'Percentage (%)' : 'Fixed (USD)'}</td>
                  <td><input type="number" class="toolbar-select" style="width:90px;height:34px;" data-mk-val="${r.id}" value="${r.value}" /></td>
                  <td><input type="checkbox" data-mk-en="${r.id}" ${r.enabled ? 'checked' : ''} /></td>
                  <td><button type="button" class="link-btn" data-mk-save="${r.id}">Save</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <form id="mk-add-form" class="filter-toolbar">
          <input name="category" class="toolbar-search" required placeholder="New category (e.g. Adventure)" />
          <select name="type" class="toolbar-select"><option value="percent">Percent (%)</option><option value="fixed">Fixed USD</option></select>
          <input name="value" type="number" class="toolbar-select" required placeholder="Value" style="width:100px;" />
          <button type="submit" class="primary-pill-btn" style="height:40px;">Add Rule</button>
        </form>
      `;
    } else if (activeTab === 'commissions') {
      const months = ['All', '2026-09', '2026-12', '2027-02', '2027-04', '2027-05'];
      const filtered = commissionMonth === 'All' ? s.bookings : s.bookings.filter((b) => String(b.departDate).startsWith(commissionMonth));
      const rev = filtered.reduce((acc, b) => acc + Number(b.totalAmount || 0), 0);
      bodyHTML = `
        <div class="filter-toolbar">
          <select class="toolbar-select" id="b2b-comm-mo">${months.map((m) => `<option ${commissionMonth === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
        </div>
        <div class="stats-row-4">
          <div class="stat-card"><strong>${filtered.length}</strong><small>Bookings</small></div>
          <div class="stat-card"><strong>${money(rev)}</strong><small>Revenue</small></div>
          <div class="stat-card"><strong>${money(Math.round(rev * 0.08))}</strong><small>Commission</small></div>
          <div class="stat-card"><strong>${money(filtered.length ? Math.round((rev * 0.08) / filtered.length) : 0)}</strong><small>Avg Comm.</small></div>
        </div>
      `;
    } else if (activeTab === 'sub-agents') {
      bodyHTML = `
        <form id="sa-add-form" class="filter-toolbar">
          <input name="agency" class="toolbar-search" required placeholder="Agency Name" />
          <input name="contact" class="toolbar-search" required placeholder="Contact Name" />
          <input name="email" type="email" class="toolbar-search" required placeholder="Email (demo — no email sent)" />
          <button type="submit" class="primary-pill-btn" style="height:40px;">Invite Sub-Agent (Demo)</button>
        </form>
        <div class="data-table-wrap">
          <table class="zolo-table">
            <thead><tr><th>Agency</th><th>Contact</th><th>Email</th><th>Bookings</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${s.subAgents.map((a) => `
                <tr>
                  <td><strong>${a.agency}</strong></td><td>${a.contact}</td><td>${a.email}</td><td>${a.bookings}</td>
                  <td><span class="status-pill">${a.status}</span></td>
                  <td><button type="button" class="link-btn" data-sa-toggle="${a.id}">${a.status === 'Active' ? 'Deactivate' : 'Activate'}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === 'settings') {
      const cfg = s.b2bSettings;
      bodyHTML = `
        <form id="b2b-set-form" class="planner-card booking-form">
          <div class="form-row-2">
            <label class="field"><span>Agency Name</span><input name="agencyName" value="${cfg.agencyName}" /></label>
            <label class="field"><span>Contact Email</span><input name="email" value="${cfg.email}" /></label>
            <label class="field"><span>Phone</span><input name="phone" value="${cfg.phone}" /></label>
            <label class="field"><span>Address</span><input name="address" value="${cfg.address}" /></label>
          </div>
          <div class="filter-row">
            <label class="inline-check"><input type="checkbox" name="bookingAlerts" ${cfg.bookingAlerts ? 'checked' : ''} /> Booking Notifications</label>
            <label class="inline-check"><input type="checkbox" name="commissionAlerts" ${cfg.commissionAlerts ? 'checked' : ''} /> Commission Alerts</label>
          </div>
          <button type="submit" class="primary-pill-btn">Save B2B Settings</button>
        </form>
      `;
    }

    container.innerHTML = `
      <div class="demo-banner"><span>B2B DEMO PORTAL</span><p>All revenue, commissions, markups, and invitations are simulated frontend records persisted in localStorage.</p></div>
      <div class="portal-shell">
        <aside class="portal-sidebar">
          <div class="portal-user-chip"><strong>${s.b2bSettings.agencyName}</strong><small>Agent Portal (Demo)</small></div>
          ${tabs.map(([id, label]) => `<button type="button" class="sidebar-btn ${activeTab === id ? 'active' : ''}" data-btab="${id}">${label}</button>`).join('')}
        </aside>
        <div class="portal-main">${bodyHTML}</div>
      </div>
    `;

    container.querySelectorAll('[data-btab]').forEach((b) => b.addEventListener('click', () => onTabChange?.(b.dataset.btab)));
    container.querySelector('#b2b-bk-search')?.addEventListener('input', (e) => { search = e.target.value; paint(); });
    container.querySelector('#b2b-bk-status')?.addEventListener('change', (e) => { statusFilter = e.target.value; paint(); });
    container.querySelector('#b2b-csv-btn')?.addEventListener('click', () => {
      downloadCSV(
        'zolo-agent-bookings.csv',
        ['Ref', 'Customer', 'Title', 'Date', 'Pax', 'AmountUSD', 'EstCommissionUSD', 'Status'],
        store.get().bookings.map((b) => [b.ref, b.travelerName, b.title, b.departDate, b.passengers || 1, b.totalAmount, Math.round(b.totalAmount * 0.08), b.status])
      );
      showToast('CSV exported');
    });
    container.querySelectorAll('[data-mk-save]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.mkSave;
      const val = Number(container.querySelector(`[data-mk-val="${id}"]`).value) || 0;
      const en = container.querySelector(`[data-mk-en="${id}"]`).checked;
      store.update((d) => {
        const r = d.markupRules.find((x) => x.id === id);
        if (r) { r.value = val; r.enabled = en; }
      });
      showToast('Markup rule saved');
      paint();
    }));
    container.querySelector('#mk-add-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.update((d) => d.markupRules.push({ id: `mk-${Date.now()}`, category: fd.get('category'), type: fd.get('type'), value: Number(fd.get('value')) || 0, enabled: true }));
      showToast('Added markup rule');
      paint();
    });
    container.querySelector('#b2b-comm-mo')?.addEventListener('change', (e) => { commissionMonth = e.target.value; paint(); });
    container.querySelector('#sa-add-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.update((d) => d.subAgents.push({ id: `sa-${Date.now()}`, agency: fd.get('agency'), contact: fd.get('contact'), email: fd.get('email'), phone: 'Configurable', status: 'Active', bookings: 0 }));
      showToast('Sub-agent added locally (no email sent)');
      paint();
    });
    container.querySelectorAll('[data-sa-toggle]').forEach((b) => b.addEventListener('click', () => {
      store.update((d) => {
        const a = d.subAgents.find((x) => x.id === b.dataset.saToggle);
        if (a) a.status = a.status === 'Active' ? 'Inactive' : 'Active';
      });
      paint();
    }));
    container.querySelector('#b2b-set-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.update((d) => {
        d.b2bSettings = { agencyName: fd.get('agencyName'), email: fd.get('email'), phone: fd.get('phone'), address: fd.get('address'), bookingAlerts: !!fd.get('bookingAlerts'), commissionAlerts: !!fd.get('commissionAlerts') };
      });
      showToast('B2B settings saved locally');
      paint();
    });
  };

  paint();
}
