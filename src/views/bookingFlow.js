import { store } from '../core/store.js';
import { formatMoney } from '../data/i18n.js';
import { generateBookingPDF } from '../utils/export.js';
import { bindTiltCards, showToast } from '../ui/effects.js';

export function initBookingFlow(container, { onGoDashboard }) {
  if (!container) return { start: () => {}, refresh: () => {} };

  let stage = 1;
  let context = {
    serviceType: 'Holiday Package',
    title: 'Paris Velvet Skyline Escape',
    destination: 'Paris',
    route: 'MAA → CDG',
    departDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 35 * 86400000).toISOString().split('T')[0],
    passengers: 2,
    partySummary: '2 Adults · 1 Room',
    seatSelection: '',
    boardingPoint: '',
    rateType: 'Standard Flexible',
    baseAmount: 2490,
    taxes: 125,
    category: 'International',
  };

  let traveler = {
    fullName: store.get().user?.name || '',
    age: '28',
    email: store.get().user?.email || '',
    phone: store.get().user?.phone || '',
    dialCode: '+91',
    passport: '',
  };

  let addons = { protection: false, prioritySupport: false };
  let paymentMethod = 'UPI';
  let couponInput = '';
  let appliedCoupon = null;
  let confirmedBooking = null;
  let errorMsg = '';

  function money(usd) {
    return formatMoney(usd, store.get().currency);
  }

  function calcTotals() {
    const addonsUSD = (addons.protection ? 49 : 0) + (addons.prioritySupport ? 29 : 0);
    const gross = Number(context.baseAmount || 0) + Number(context.taxes || 0) + addonsUSD;
    let discountUSD = 0;
    if (appliedCoupon) {
      discountUSD =
        appliedCoupon.discountType === 'percent'
          ? Math.round((gross * appliedCoupon.discountValue) / 100)
          : Number(appliedCoupon.discountValue);
    }
    const finalUSD = Math.max(0, gross - discountUSD);
    return { base: context.baseAmount, taxes: context.taxes, addonsUSD, discountUSD, finalUSD };
  }

  function render() {
    const totals = calcTotals();
    container.innerHTML = `
      <div class="planner-stepper" style="grid-template-columns:repeat(4,1fr);">
        ${[
          [1, 'Travellers'],
          [2, 'Review & Coupon'],
          [3, 'Payment (Demo)'],
          [4, 'Confirmation'],
        ].map(([num, label]) => `
          <div class="stepper-node ${stage === num ? 'is-active' : ''} ${stage > num ? 'is-done' : ''}">
            <span class="step-num">0${num}</span>
            <span class="step-label">${label}</span>
          </div>
        `).join('')}
      </div>

      <div class="booking-flow-grid">
        <div class="planner-card">
          <div class="demo-banner" style="margin-bottom:18px;">
            <span>DEMO FLOW</span>
            <p>Simulated 4-stage checkout. No real payment card, UPI transfer, or supplier booking is charged.</p>
          </div>
          ${errorMsg ? `<div class="form-error" style="margin-bottom:12px;">${errorMsg}</div>` : ''}

          ${stage === 1 ? `
            <div class="planner-step-head"><h3>Traveller Details</h3><p>Confirm primary traveller info for your ${context.serviceType}.</p></div>
            <div class="form-row-2">
              <label class="field"><span>Full Name *</span><input id="bf-name" required value="${traveler.fullName}" placeholder="As on ID / Passport" /></label>
              <label class="field"><span>Age</span><input id="bf-age" type="number" min="1" max="110" value="${traveler.age}" /></label>
              <label class="field"><span>Email *</span><input id="bf-email" type="email" required value="${traveler.email}" placeholder="you@domain.com" /></label>
              <label class="field"><span>Phone Number *</span>
                <div style="display:flex;gap:8px;">
                  <select id="bf-dial" style="width:92px;"><option ${traveler.dialCode === '+91' ? 'selected' : ''}>+91</option><option ${traveler.dialCode === '+1' ? 'selected' : ''}>+1</option><option ${traveler.dialCode === '+44' ? 'selected' : ''}>+44</option><option ${traveler.dialCode === '+971' ? 'selected' : ''}>+971</option></select>
                  <input id="bf-phone" style="flex:1;" value="${traveler.phone}" placeholder="98765 43210" />
                </div>
              </label>
              <label class="field"><span>Passport No. (Optional)</span><input id="bf-pass" value="${traveler.passport}" placeholder="Required only for intl." /></label>
              <div class="field"><span>Selected Dates</span><div class="selected-readout">${context.departDate}${context.returnDate ? ` → ${context.returnDate}` : ''}</div></div>
            </div>
            ${context.seatSelection ? `<p class="ts-note-inline" style="margin-top:14px;">Preserved Bus Seats: <strong>${context.seatSelection}</strong> · Boarding: <strong>${context.boardingPoint}</strong></p>` : ''}
            <div class="planner-nav-row"><span class="planner-progress-text">Step 1 / 4</span><button type="button" class="primary-pill-btn" id="bf-to-2">Continue to Review →</button></div>
          ` : ''}

          ${stage === 2 ? `
            <div class="planner-step-head"><h3>Review &amp; Apply Coupon</h3><p>Check your route, rate option, optional add-ons, and promo code.</p></div>
            <div class="planner-summary-grid" style="margin-bottom:18px;">
              <div><small>SERVICE</small><strong>${context.serviceType}</strong></div>
              <div><small>TITLE</small><strong>${context.title}</strong></div>
              <div><small>ROUTE</small><strong>${context.route}</strong></div>
              <div><small>PARTY / RATE</small><strong>${context.partySummary} · ${context.rateType || 'Standard'}</strong></div>
              <div><small>TRAVELLER</small><strong>${traveler.fullName} · ${traveler.email}</strong></div>
              <div><small>DATES</small><strong>${context.departDate}${context.returnDate ? ` → ${context.returnDate}` : ''}</strong></div>
              ${context.seatSelection ? `<div><small>BUS SEATS</small><strong>${context.seatSelection} (${context.boardingPoint})</strong></div>` : ''}
            </div>
            <div class="addon-checks">
              <label class="inline-check-card"><input type="checkbox" id="bf-add-prot" ${addons.protection ? 'checked' : ''} /> <span><strong>Flexible Protection Assist (Sample)</strong><small>+ ${money(49)}</small></span></label>
              <label class="inline-check-card"><input type="checkbox" id="bf-add-sup" ${addons.prioritySupport ? 'checked' : ''} /> <span><strong>Dedicated Concierge Desk (Sample)</strong><small>+ ${money(29)}</small></span></label>
            </div>
            <div style="display:flex;gap:10px;margin:18px 0;">
              <input class="toolbar-search" id="bf-coupon" placeholder="Coupon code (try ZOLO3D10, HONEYMOON150, INDIAROAM)" value="${couponInput}" />
              <button type="button" class="ghost-pill-btn" id="bf-apply-coupon" style="height:40px;">Apply</button>
            </div>
            <div class="planner-nav-row">
              <button type="button" class="ghost-pill-btn" id="bf-back-1">← Edit Details</button>
              <button type="button" class="primary-pill-btn" id="bf-to-3">Proceed to Payment →</button>
            </div>
          ` : ''}

          ${stage === 3 ? `
            <div class="planner-step-head"><h3>Payment Presentation (Demo)</h3><p>Select a simulated method to complete your demo booking record and generate PDF documents.</p></div>
            <div class="filter-row" style="margin-bottom:18px;">
              ${['UPI', 'Credit / Debit Card', 'Net Banking'].map((m) => `<button type="button" class="filter-pill ${paymentMethod === m ? 'active' : ''}" data-pay="${m}">${m}</button>`).join('')}
            </div>
            <div class="info-panel" style="margin-bottom:18px;">
              <p>Selected Method: <strong>${paymentMethod}</strong> · No real card number or banking credential is collected. Clicking confirm stores a demo booking inside your local browser dashboard and unlocks real client-side PDF Ticket / Voucher / Invoice downloads.</p>
            </div>
            <div class="planner-nav-row">
              <button type="button" class="ghost-pill-btn" id="bf-back-2">← Back</button>
              <button type="button" class="primary-pill-btn" id="bf-confirm-btn">Complete Demo Booking · ${money(totals.finalUSD)}</button>
            </div>
          ` : ''}

          ${stage === 4 && confirmedBooking ? `
            <div class="boarding-pass tilt-3d" data-tilt="10" style="margin-bottom:20px;">
              <div class="tilt-glare"></div>
              <div class="bp-top">
                <span class="bp-brand">ZOLO · ${confirmedBooking.serviceType.toUpperCase()}</span>
                <span class="bp-status">DEMO CONFIRMED</span>
              </div>
              <div class="bp-route">
                <div><span class="bp-code">${confirmedBooking.ref.slice(-4)}</span><small>REF ID</small></div>
                <div class="bp-line"><span></span>✈<span></span></div>
                <div class="bp-dest"><span class="bp-code">${String(confirmedBooking.destination).slice(0, 6).toUpperCase()}</span><small>${confirmedBooking.route}</small></div>
              </div>
              <div class="bp-meta">
                <div><small>TRAVELLER</small><strong>${confirmedBooking.travelerName}</strong></div>
                <div><small>DEMO TOTAL</small><strong>${money(confirmedBooking.totalAmount)}</strong></div>
                <div><small>DATES</small><strong>${confirmedBooking.departDate}${confirmedBooking.returnDate ? ` → ${confirmedBooking.returnDate}` : ''}</strong></div>
                <div><small>PAYMENT</small><strong>${paymentMethod} (Simulated)</strong></div>
                ${confirmedBooking.seatSelection ? `<div><small>SEATS</small><strong>${confirmedBooking.seatSelection}</strong></div><div><small>BOARDING</small><strong>${confirmedBooking.boardingPoint}</strong></div>` : ''}
              </div>
            </div>
            <div class="dest-cta-row">
              <button type="button" class="primary-pill-btn" id="bf-dl-ticket">Download Ticket PDF</button>
              <button type="button" class="ghost-pill-btn" id="bf-dl-voucher">Voucher PDF</button>
              <button type="button" class="ghost-pill-btn" id="bf-dl-invoice">Invoice PDF</button>
              <button type="button" class="ghost-pill-btn" id="bf-go-dash">My Bookings →</button>
            </div>
          ` : ''}
        </div>

        <aside class="info-panel fare-summary-card">
          <h4>Fare Breakdown</h4>
          <div class="fare-rows">
            <div><span>Base Fare</span><strong>${money(totals.base)}</strong></div>
            <div><span>Taxes &amp; Fees (Est.)</span><strong>${money(totals.taxes)}</strong></div>
            ${totals.addonsUSD ? `<div><span>Optional Add-ons</span><strong>+ ${money(totals.addonsUSD)}</strong></div>` : ''}
            ${totals.discountUSD ? `<div style="color:var(--accent);"><span>Coupon (${appliedCoupon.code})</span><strong>− ${money(totals.discountUSD)}</strong></div>` : ''}
            <div class="fare-total"><span>Total Payable (Demo)</span><strong>${money(totals.finalUSD)}</strong></div>
          </div>
          <p class="ts-sub" style="margin-top:12px;">Illustrative quote locked locally for 15:00 min preview. Converted at indicative ${store.get().currency} rate.</p>
        </aside>
      </div>
    `;

    bindEvents();
    bindTiltCards(container);
  }

  function syncTraveler() {
    traveler.fullName = container.querySelector('#bf-name')?.value.trim() ?? traveler.fullName;
    traveler.age = container.querySelector('#bf-age')?.value ?? traveler.age;
    traveler.email = container.querySelector('#bf-email')?.value.trim() ?? traveler.email;
    traveler.dialCode = container.querySelector('#bf-dial')?.value ?? traveler.dialCode;
    traveler.phone = container.querySelector('#bf-phone')?.value.trim() ?? traveler.phone;
    traveler.passport = container.querySelector('#bf-pass')?.value.trim() ?? traveler.passport;
  }

  function bindEvents() {
    container.querySelector('#bf-to-2')?.addEventListener('click', () => {
      syncTraveler();
      if (!traveler.fullName || !traveler.email.includes('@')) {
        errorMsg = 'Please enter a valid full name and email address.';
        render();
        return;
      }
      errorMsg = '';
      stage = 2;
      render();
    });
    container.querySelector('#bf-back-1')?.addEventListener('click', () => { stage = 1; render(); });
    container.querySelector('#bf-to-3')?.addEventListener('click', () => { stage = 3; render(); });
    container.querySelector('#bf-back-2')?.addEventListener('click', () => { stage = 2; render(); });
    container.querySelector('#bf-add-prot')?.addEventListener('change', (e) => { addons.protection = e.target.checked; render(); });
    container.querySelector('#bf-add-sup')?.addEventListener('change', (e) => { addons.prioritySupport = e.target.checked; render(); });

    container.querySelector('#bf-apply-coupon')?.addEventListener('click', () => {
      couponInput = (container.querySelector('#bf-coupon')?.value || '').trim().toUpperCase();
      const offer = store.get().offers.find((o) => o.active && o.code.toUpperCase() === couponInput);
      if (!offer) {
        appliedCoupon = null;
        errorMsg = `Coupon "${couponInput}" not active or not found. Try ZOLO3D10 or INDIAROAM.`;
      } else {
        appliedCoupon = offer;
        errorMsg = '';
        showToast(`Applied ${offer.code} (${offer.discountLabel})`);
      }
      render();
    });

    container.querySelectorAll('[data-pay]').forEach((b) =>
      b.addEventListener('click', () => { paymentMethod = b.dataset.pay; render(); })
    );

    container.querySelector('#bf-confirm-btn')?.addEventListener('click', () => {
      const totals = calcTotals();
      const ref = `ZOLO-DEMO-${String(Math.floor(1000 + Math.random() * 9000))}`;
      confirmedBooking = {
        ref,
        serviceType: context.serviceType,
        title: context.title,
        destination: context.destination,
        route: context.route,
        travelerName: traveler.fullName,
        email: traveler.email,
        phone: `${traveler.dialCode} ${traveler.phone}`,
        departDate: context.departDate,
        returnDate: context.returnDate || '',
        passengers: context.passengers,
        partySummary: context.partySummary,
        seatSelection: context.seatSelection || '',
        boardingPoint: context.boardingPoint || '',
        rateType: context.rateType || 'Standard',
        baseAmount: totals.base,
        taxes: totals.taxes,
        addonsAmount: totals.addonsUSD,
        discount: totals.discountUSD,
        couponCode: appliedCoupon?.code || '',
        totalAmount: totals.finalUSD,
        status: 'Confirmed (Demo)',
        paymentStatus: 'Demo Paid',
        supplierStatus: 'Simulated Hold',
        timeline: [{ label: 'Enquiry Created', date: new Date().toISOString().split('T')[0] }, { label: 'Confirmed (Demo)', date: new Date().toISOString().split('T')[0] }],
      };
      store.addBooking(confirmedBooking);
      stage = 4;
      showToast(`Demo booking ${ref} saved to My Bookings`);
      render();
    });

    container.querySelector('#bf-dl-ticket')?.addEventListener('click', () => generateBookingPDF(confirmedBooking, 'ticket', store.get().currency));
    container.querySelector('#bf-dl-voucher')?.addEventListener('click', () => generateBookingPDF(confirmedBooking, 'voucher', store.get().currency));
    container.querySelector('#bf-dl-invoice')?.addEventListener('click', () => generateBookingPDF(confirmedBooking, 'invoice', store.get().currency));
    container.querySelector('#bf-go-dash')?.addEventListener('click', () => onGoDashboard?.());
  }

  render();

  return {
    start: (ctx) => {
      context = { ...context, ...ctx };
      appliedCoupon = null;
      couponInput = '';
      errorMsg = '';
      confirmedBooking = null;
      stage = 1;
      render();
    },
    refresh: render,
  };
}
