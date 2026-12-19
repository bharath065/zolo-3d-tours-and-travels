import { DESTINATIONS } from '../data/destinations.js';
import { bindTiltCards, showToast } from './effects.js';

const STEPS = [
  { id: 1, label: 'Destinations' },
  { id: 2, label: 'Schedule' },
  { id: 3, label: 'Style' },
  { id: 4, label: 'Preferences' },
  { id: 5, label: 'Contact' },
  { id: 6, label: 'Summary' },
];

const STYLE_OPTIONS = ['Luxury', 'Honeymoon', 'Family', 'Adventure', 'Relaxation', 'Cultural', 'Budget', 'Private Tour', 'Group Tour'];

export function initTripPlanner(container) {
  if (!container) return;

  const state = {
    step: 1,
    scope: 'International',
    selectedDests: ['paris'],
    travelMonth: 'May 2027',
    originCity: '',
    departDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 36 * 86400000).toISOString().split('T')[0],
    adults: 2,
    children: 0,
    rooms: 1,
    budget: '$2,000 – $4,000 / guest',
    hotelTier: '5-Star Boutique / Resort',
    styles: ['Luxury', 'Cultural'],
    dietary: 'No Preference',
    accessibility: '',
    transport: 'Private Chauffeur / Transfers',
    specialRequests: '',
    fullName: '',
    email: '',
    phone: '',
    contactMethod: 'Email',
    submitted: false,
    refId: '',
  };

  function render() {
    if (state.submitted) {
      container.innerHTML = `
        <div class="planner-done tilt-3d" data-tilt="10">
          <div class="tilt-glare"></div>
          <div class="drawer-eyebrow">TRIP ENQUIRY RECORDED</div>
          <h3>Ref: ${state.refId}</h3>
          <p class="planner-done-lead">
            Thank you, <strong>${state.fullName}</strong>. Your custom journey request for
            <strong>${state.selectedDests.map((id) => DESTINATIONS.find((d) => d.id === id)?.name || id).join(', ')}</strong>
            has been prepared as a sample enquiry.
          </p>
          <p class="planner-disclaimer">
            Note: This is a customized trip enquiry acknowledgement — not a confirmed reservation, hotel hold, or paid ticket.
          </p>
          <button class="primary-pill-btn" id="planner-restart-btn" type="button">Plan Another Journey</button>
        </div>
      `;
      container.querySelector('#planner-restart-btn').addEventListener('click', () => {
        state.submitted = false;
        state.step = 1;
        render();
      });
      bindTiltCards(container);
      return;
    }

    const filteredDests =
      state.scope === 'Both'
        ? DESTINATIONS
        : DESTINATIONS.filter((d) => d.scope === state.scope);

    container.innerHTML = `
      <div class="planner-stepper" role="tablist" aria-label="Trip planner steps">
        ${STEPS.map((s) => `
          <button type="button" class="stepper-node ${s.id === state.step ? 'is-active' : ''} ${s.id < state.step ? 'is-done' : ''}" data-step="${s.id}">
            <span class="step-num">0${s.id}</span>
            <span class="step-label">${s.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="planner-card">
        <div id="planner-error" class="form-error" role="alert"></div>
        ${state.step === 1 ? `
          <div class="planner-step-head">
            <h3>Where should we take you?</h3>
            <p>Choose domestic, international, or mix multiple destinations into one seamless circuit.</p>
          </div>
          <div class="filter-row" style="margin-bottom:18px;">
            ${['International', 'Domestic', 'Both'].map((sc) => `
              <button type="button" class="filter-pill ${state.scope === sc ? 'active' : ''}" data-scope="${sc}">${sc}</button>
            `).join('')}
          </div>
          <div class="planner-dest-chips">
            ${filteredDests.map((d) => `
              <button type="button" class="planner-dest-chip ${state.selectedDests.includes(d.id) ? 'is-selected' : ''}" data-dest="${d.id}">
                <img src="${d.cardImage}" alt="${d.name}" loading="lazy" />
                <span><strong>${d.name}</strong><small>${d.country}</small></span>
              </button>
            `).join('')}
          </div>
          <div class="form-row-2" style="margin-top:20px;">
            <label class="field"><span>Preferred Travel Month</span>
              <select id="pl-month">
                ${['Flexible', 'Jan 2027', 'Feb 2027', 'Mar 2027', 'Apr 2027', 'May 2027', 'Jun 2027', 'Jul 2027', 'Aug 2027', 'Sep 2027', 'Oct 2027', 'Nov 2027', 'Dec 2027'].map(
                  (m) => `<option value="${m}" ${state.travelMonth === m ? 'selected' : ''}>${m}</option>`
                ).join('')}
              </select>
            </label>
            <div class="field"><span>Selected Destinations (${state.selectedDests.length})</span>
              <div class="selected-readout">${state.selectedDests.map((id) => DESTINATIONS.find((d) => d.id === id)?.name).filter(Boolean).join(' · ') || 'None selected'}</div>
            </div>
          </div>
        ` : ''}

        ${state.step === 2 ? `
          <div class="planner-step-head">
            <h3>Travel dates &amp; party size</h3>
            <p>Help us align flight routing, transfer vehicles, and room layouts.</p>
          </div>
          <div class="form-row-2">
            <label class="field"><span>Departure City</span><input id="pl-origin" type="text" placeholder="e.g., Chennai, Mumbai, London" value="${state.originCity}" /></label>
            <label class="field"><span>Number of Rooms</span>
              <select id="pl-rooms">
                ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${Number(state.rooms) === n ? 'selected' : ''}>${n} Room(s)</option>`).join('')}
              </select>
            </label>
            <label class="field"><span>Departure Date</span><input id="pl-depart" type="date" value="${state.departDate}" /></label>
            <label class="field"><span>Return Date</span><input id="pl-return" type="date" value="${state.returnDate}" /></label>
            <label class="field"><span>Adults</span>
              <select id="pl-adults">
                ${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => `<option value="${n}" ${Number(state.adults) === n ? 'selected' : ''}>${n} Adult(s)</option>`).join('')}
              </select>
            </label>
            <label class="field"><span>Children</span>
              <select id="pl-children">
                ${[0, 1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${Number(state.children) === n ? 'selected' : ''}>${n} Child(ren)</option>`).join('')}
              </select>
            </label>
          </div>
        ` : ''}

        ${state.step === 3 ? `
          <div class="planner-step-head">
            <h3>Budget &amp; travel style</h3>
            <p>Select every mood that defines your ideal pace and hotel standard.</p>
          </div>
          <div class="form-row-2" style="margin-bottom:20px;">
            <label class="field"><span>Indicative Budget Range</span>
              <select id="pl-budget">
                ${['Under $1,000 / guest', '$1,000 – $2,000 / guest', '$2,000 – $4,000 / guest', '$4,000 – $7,500 / guest', '$7,500+ Ultra-Luxury'].map(
                  (b) => `<option value="${b}" ${state.budget === b ? 'selected' : ''}>${b}</option>`
                ).join('')}
              </select>
            </label>
            <label class="field"><span>Preferred Accommodation</span>
              <select id="pl-hotel">
                ${['3-Star Value Stay', '4-Star Comfort / Boutique', '5-Star Boutique / Resort', 'Private Pool Villa / Overwater', 'Heritage Palace / Chalet'].map(
                  (h) => `<option value="${h}" ${state.hotelTier === h ? 'selected' : ''}>${h}</option>`
                ).join('')}
              </select>
            </label>
          </div>
          <div class="field">
            <span>Travel Style Preferences</span>
            <div class="style-chip-grid">
              ${STYLE_OPTIONS.map((st) => `
                <button type="button" class="filter-pill ${state.styles.includes(st) ? 'active' : ''}" data-style="${st}">${st}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${state.step === 4 ? `
          <div class="planner-step-head">
            <h3>Personal touches &amp; comfort</h3>
            <p>Tell us about meals, mobility needs, transportation, or celebrations.</p>
          </div>
          <div class="form-row-2" style="margin-bottom:16px;">
            <label class="field"><span>Dietary Preference</span>
              <select id="pl-diet">
                ${['No Preference', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-Free', 'Jain'].map(
                  (d) => `<option value="${d}" ${state.dietary === d ? 'selected' : ''}>${d}</option>`
                ).join('')}
              </select>
            </label>
            <label class="field"><span>Transportation Style</span>
              <select id="pl-transport">
                ${['Private Chauffeur / Transfers', 'Scenic Rail + Private Cars', 'Small Group Coach', 'Self-Drive Rental', 'Flexible Mix'].map(
                  (t) => `<option value="${t}" ${state.transport === t ? 'selected' : ''}>${t}</option>`
                ).join('')}
              </select>
            </label>
          </div>
          <label class="field" style="margin-bottom:14px;"><span>Accessibility / Mobility Notes (Optional)</span>
            <input id="pl-access" type="text" placeholder="Wheelchair-friendly rooms, minimal stairs, senior pacing…" value="${state.accessibility}" />
          </label>
          <label class="field"><span>Special Requests &amp; Occasions</span>
            <textarea id="pl-notes" rows="3" placeholder="Honeymoon cake, anniversary dinner, helicopter upgrade, photographer…">${state.specialRequests}</textarea>
          </label>
        ` : ''}

        ${state.step === 5 ? `
          <div class="planner-step-head">
            <h3>Where should we send your draft itinerary?</h3>
            <p>Our travel desk prepares a tailored proposal using these contact details.</p>
          </div>
          <div class="form-row-2">
            <label class="field"><span>Full Name *</span><input id="pl-name" type="text" required placeholder="Your full name" value="${state.fullName}" /></label>
            <label class="field"><span>Email Address *</span><input id="pl-email" type="email" required placeholder="you@domain.com" value="${state.email}" /></label>
            <label class="field"><span>Phone / WhatsApp (Optional)</span><input id="pl-phone" type="tel" placeholder="+91 / +1 ..." value="${state.phone}" /></label>
            <label class="field"><span>Preferred Contact Method</span>
              <select id="pl-contact">
                ${['Email', 'Phone Call', 'WhatsApp'].map((m) => `<option value="${m}" ${state.contactMethod === m ? 'selected' : ''}>${m}</option>`).join('')}
              </select>
            </label>
          </div>
        ` : ''}

        ${state.step === 6 ? `
          <div class="planner-step-head">
            <h3>Review your custom journey</h3>
            <p>Double-check your preferences below before submitting your enquiry. Click any step above to edit.</p>
          </div>
          <div class="planner-summary-grid">
            <div><small>DESTINATIONS</small><strong>${state.selectedDests.map((id) => DESTINATIONS.find((d) => d.id === id)?.name).filter(Boolean).join(' · ')}</strong></div>
            <div><small>DATES</small><strong>${state.departDate} → ${state.returnDate} (${state.travelMonth})</strong></div>
            <div><small>TRAVELERS</small><strong>${state.adults} Adult(s), ${state.children} Child · ${state.rooms} Room(s)</strong></div>
            <div><small>BUDGET &amp; STAY</small><strong>${state.budget} · ${state.hotelTier}</strong></div>
            <div><small>STYLES</small><strong>${state.styles.join(', ') || 'Custom'}</strong></div>
            <div><small>LOGISTICS</small><strong>${state.transport} · ${state.dietary}</strong></div>
            <div><small>CONTACT</small><strong>${state.fullName} · ${state.email} (${state.contactMethod})</strong></div>
            <div><small>SPECIAL NOTES</small><strong>${state.specialRequests || state.accessibility || 'None'}</strong></div>
          </div>
        ` : ''}

        <div class="planner-nav-row">
          <button type="button" class="ghost-pill-btn" id="pl-back" ${state.step === 1 ? 'disabled' : ''}>← Back</button>
          <span class="planner-progress-text">Step ${state.step} of ${STEPS.length}</span>
          ${state.step < 6
            ? `<button type="button" class="primary-pill-btn" id="pl-next">Continue →</button>`
            : `<button type="button" class="primary-pill-btn" id="pl-submit">Submit Trip Enquiry</button>`}
        </div>
      </div>
    `;

    bindEvents();
  }

  function collectInputs() {
    const get = (id) => container.querySelector(`#${id}`);
    if (get('pl-month')) state.travelMonth = get('pl-month').value;
    if (get('pl-origin')) state.originCity = get('pl-origin').value.trim();
    if (get('pl-depart')) state.departDate = get('pl-depart').value;
    if (get('pl-return')) state.returnDate = get('pl-return').value;
    if (get('pl-adults')) state.adults = get('pl-adults').value;
    if (get('pl-children')) state.children = get('pl-children').value;
    if (get('pl-rooms')) state.rooms = get('pl-rooms').value;
    if (get('pl-budget')) state.budget = get('pl-budget').value;
    if (get('pl-hotel')) state.hotelTier = get('pl-hotel').value;
    if (get('pl-diet')) state.dietary = get('pl-diet').value;
    if (get('pl-transport')) state.transport = get('pl-transport').value;
    if (get('pl-access')) state.accessibility = get('pl-access').value.trim();
    if (get('pl-notes')) state.specialRequests = get('pl-notes').value.trim();
    if (get('pl-name')) state.fullName = get('pl-name').value.trim();
    if (get('pl-email')) state.email = get('pl-email').value.trim();
    if (get('pl-phone')) state.phone = get('pl-phone').value.trim();
    if (get('pl-contact')) state.contactMethod = get('pl-contact').value;
  }

  function validateStep(step) {
    const errEl = container.querySelector('#planner-error');
    if (errEl) errEl.textContent = '';
    if (step === 1 && state.selectedDests.length === 0) {
      if (errEl) errEl.textContent = 'Please select at least one destination to continue.';
      return false;
    }
    if (step === 2 && state.departDate && state.returnDate && state.returnDate < state.departDate) {
      if (errEl) errEl.textContent = 'Return date must be on or after the departure date.';
      return false;
    }
    if (step === 5 && (!state.fullName || !state.email || !state.email.includes('@'))) {
      if (errEl) errEl.textContent = 'Please enter your full name and a valid email address.';
      return false;
    }
    return true;
  }

  function bindEvents() {
    container.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        collectInputs();
        const target = Number(btn.dataset.step);
        if (target <= state.step || validateStep(state.step)) {
          state.step = target;
          render();
        }
      });
    });

    container.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        collectInputs();
        state.scope = btn.dataset.scope;
        render();
      });
    });

    container.querySelectorAll('[data-dest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        collectInputs();
        const id = btn.dataset.dest;
        if (state.selectedDests.includes(id)) {
          state.selectedDests = state.selectedDests.filter((x) => x !== id);
        } else {
          state.selectedDests.push(id);
        }
        render();
      });
    });

    container.querySelectorAll('[data-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        collectInputs();
        const st = btn.dataset.style;
        state.styles = state.styles.includes(st) ? state.styles.filter((x) => x !== st) : [...state.styles, st];
        render();
      });
    });

    container.querySelector('#pl-back')?.addEventListener('click', () => {
      collectInputs();
      if (state.step > 1) {
        state.step--;
        render();
      }
    });

    container.querySelector('#pl-next')?.addEventListener('click', () => {
      collectInputs();
      if (validateStep(state.step)) {
        state.step++;
        render();
      }
    });

    container.querySelector('#pl-submit')?.addEventListener('click', () => {
      collectInputs();
      state.refId = `ZOLO-TRIP-${String(Math.floor(1000 + Math.random() * 9000))}`;
      state.submitted = true;
      showToast(`Trip enquiry ${state.refId} prepared`);
      render();
    });
  }

  render();
}
