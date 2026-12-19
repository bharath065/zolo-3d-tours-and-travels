import { DESTINATIONS } from '../data/destinations.js';
import { HOLIDAY_PACKAGES, PACKAGES } from '../data/packages.js';
import { SITE_CONFIG } from '../data/config.js';
import { bindTiltCards } from './effects.js';

export function initBookingDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('booking-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const form = document.getElementById('booking-form');
  const passWrap = document.getElementById('boarding-pass-wrap');
  const resetBtn = document.getElementById('bp-reset-btn');
  const formError = document.getElementById('booking-form-error');

  const destSelect = document.getElementById('book-destination');
  const pkgSelect = document.getElementById('book-package');
  const tierSelect = document.getElementById('book-tier');
  const originInput = document.getElementById('book-origin');
  const departInput = document.getElementById('book-date');
  const returnInput = document.getElementById('book-return-date');
  const adultsSelect = document.getElementById('book-adults');
  const childrenSelect = document.getElementById('book-children');
  const roomsSelect = document.getElementById('book-rooms');
  const budgetSelect = document.getElementById('book-budget');
  const nameInput = document.getElementById('book-name');
  const phoneInput = document.getElementById('book-phone');
  const emailInput = document.getElementById('book-email');
  const notesInput = document.getElementById('book-notes');

  // Populate destination & package dropdowns from shared data models
  destSelect.innerHTML = DESTINATIONS.map(
    (d) => `<option value="${d.id}">${d.name}, ${d.country} (${d.airportCode}) — From ${d.priceLabel}</option>`
  ).join('');

  pkgSelect.innerHTML =
    `<option value="">Custom / No Specific Package</option>` +
    HOLIDAY_PACKAGES.map(
      (p) => `<option value="${p.id}">${p.title} (${p.days}D/${p.nights}N · ${p.priceLabel})</option>`
    ).join('');

  tierSelect.innerHTML = PACKAGES.map((t) => `<option value="${t.name}">${t.name} (${t.price})</option>`).join('');

  // Sensible default dates (+30 / +35 days)
  const d1 = new Date(Date.now() + 30 * 86400000);
  const d2 = new Date(Date.now() + 35 * 86400000);
  departInput.value = d1.toISOString().split('T')[0];
  returnInput.value = d2.toISOString().split('T')[0];

  function open(opts = {}) {
    if (opts.destinationId) destSelect.value = opts.destinationId;
    if (opts.packageId) {
      pkgSelect.value = opts.packageId;
      const pkg = HOLIDAY_PACKAGES.find((p) => p.id === opts.packageId);
      if (pkg) destSelect.value = pkg.destinationId;
    } else if (opts.packageId === '') {
      pkgSelect.value = '';
    }
    if (opts.tier) tierSelect.value = opts.tier;
    if (opts.notes) notesInput.value = opts.notes;
    if (formError) formError.textContent = '';

    form.hidden = false;
    passWrap.hidden = true;
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => nameInput.focus(), 180);
  }

  function close() {
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formError) formError.textContent = '';

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const dep = departInput.value;
    const ret = returnInput.value;

    if (!fullName || !email || !email.includes('@')) {
      if (formError) formError.textContent = 'Please enter your full name and a valid email address.';
      return;
    }
    if (dep && ret && ret < dep) {
      if (formError) formError.textContent = 'Return date must be on or after the departure date.';
      return;
    }

    const dest = DESTINATIONS.find((d) => d.id === destSelect.value) || DESTINATIONS[0];
    const pkg = HOLIDAY_PACKAGES.find((p) => p.id === pkgSelect.value);
    const originCode = (originInput.value.trim().slice(0, 4) || 'HOME').toUpperCase();
    const ref = `ZOLO-ENQ-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const travelersText = `${adultsSelect.value} Adult(s)${childrenSelect.value !== '0' ? `, ${childrenSelect.value} Child` : ''}`;

    document.getElementById('bp-origin').textContent = originCode;
    document.getElementById('bp-code').textContent = dest.airportCode;
    document.getElementById('bp-city').textContent = dest.name.toUpperCase();
    document.getElementById('bp-name').textContent = fullName;
    document.getElementById('bp-date').textContent = dep || 'Flexible';
    document.getElementById('bp-return').textContent = ret || 'Flexible';
    document.getElementById('bp-travelers').textContent = `${travelersText} · ${roomsSelect.value} Rm`;
    document.getElementById('bp-package').textContent = pkg ? pkg.title : tierSelect.value;
    document.getElementById('bp-budget').textContent = budgetSelect.value;
    document.getElementById('bp-ref').textContent = ref;
    document.getElementById('bp-demo-note').textContent = SITE_CONFIG.isDemoMode
      ? 'This is a travel enquiry reference (not a confirmed flight ticket or paid booking). Connect a live enquiry API to route submissions to your sales desk.'
      : 'Our travel designer will review your request and share tailored options shortly.';

    form.hidden = true;
    passWrap.hidden = false;
    bindTiltCards(passWrap);
  });

  resetBtn.addEventListener('click', () => {
    form.hidden = false;
    passWrap.hidden = true;
  });

  return { open, close, isOpen: () => drawer.classList.contains('is-open') };
}
