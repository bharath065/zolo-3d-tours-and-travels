import { HOLIDAY_PACKAGES } from '../data/packages.js';
import {
  SEED_BOOKINGS,
  SEED_ENQUIRIES,
  SEED_USERS,
  SEED_OFFERS,
  SEED_BLOGS,
  SEED_SUBAGENTS,
  SEED_MARKUP_RULES,
} from '../data/ecosystem.js';

const STORE_KEY = 'zolo_platform_state_v2';

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function defaultState() {
  // Migrate legacy keys seamlessly if present (saes-user, saes-wishlist, saes-demo-bookings, zolo_wishlist_v1)
  const legacyUser = safeParse(localStorage.getItem('saes-user'), null);
  const legacyWish = safeParse(localStorage.getItem('saes-wishlist'), null) || safeParse(localStorage.getItem('zolo_wishlist_v1'), []);
  const legacyBookings = safeParse(localStorage.getItem('saes-demo-bookings'), []);

  return {
    version: 2,
    currency: 'INR',
    language: 'en',
    user: legacyUser || null, // { name, email, role: 'customer'|'agent'|'admin', phone, city, prefs }
    wishlist: Array.isArray(legacyWish) ? legacyWish : [],
    bookings: [...(Array.isArray(legacyBookings) ? legacyBookings : []), ...SEED_BOOKINGS],
    enquiries: [...SEED_ENQUIRIES],
    users: [...SEED_USERS],
    packages: [...HOLIDAY_PACKAGES],
    offers: [...SEED_OFFERS],
    blogs: [...SEED_BLOGS],
    pageContent: {
      aboutTitle: 'About Zolo Tours & Travels',
      aboutSummary: 'Blending an interactive 3D Earth atlas with full-service domestic & international travel agency operations.',
      homeBanner: 'Explore 20+ destinations, compare holiday packages, and plan customized journeys inside one unified 3D universe.',
    },
    subAgents: [...SEED_SUBAGENTS],
    markupRules: [...SEED_MARKUP_RULES],
    priceAlerts: [],
    b2bSettings: {
      agencyName: 'Partner Horizon Travels (Demo)',
      email: 'partner@example.com',
      phone: 'Configurable',
      address: 'Configurable Agency Address',
      bookingAlerts: true,
      commissionAlerts: true,
    },
    adminSettings: {
      siteName: 'Zolo Tours & Travels',
      defaultCurrency: 'INR',
      defaultLanguage: 'en',
      timezone: 'Asia/Kolkata',
      emailNotifications: true,
      twoFactorPresentation: false,
      rateLimitHint: '60 req/min (server required)',
      autoLogoutMins: 30,
      logRetentionDays: 90,
      smtpHost: '',
    },
  };
}

let state = (() => {
  const saved = safeParse(localStorage.getItem(STORE_KEY), null);
  if (!saved || saved.version !== 2) return defaultState();
  return { ...defaultState(), ...saved };
})();

const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    // Keep legacy mirrors synced for compatibility
    localStorage.setItem('zolo_wishlist_v1', JSON.stringify(state.wishlist));
    localStorage.setItem('saes-wishlist', JSON.stringify(state.wishlist));
    if (state.user) localStorage.setItem('saes-user', JSON.stringify(state.user));
    else localStorage.removeItem('saes-user');
  } catch {
    // ignore storage limits
  }
  listeners.forEach((fn) => {
    try { fn(state); } catch (e) { console.error(e); }
  });
}

export const store = {
  get: () => state,
  subscribe: (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  update: (patchFn) => {
    patchFn(state);
    persist();
  },
  resetAll: () => {
    state = defaultState();
    localStorage.removeItem(STORE_KEY);
    persist();
  },
  exportSnapshot: () => JSON.parse(JSON.stringify(state)),
  restoreSnapshot: (obj) => {
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.packages) || !Array.isArray(obj.bookings)) {
      throw new Error('Invalid backup JSON: missing required packages/bookings arrays.');
    }
    state = { ...defaultState(), ...obj, version: 2 };
    persist();
  },
  // Convenience helpers
  setCurrency: (code) => { state.currency = code; persist(); },
  setLanguage: (lang) => { state.language = lang; persist(); },
  setUser: (user) => { state.user = user; persist(); },
  logout: () => { state.user = null; persist(); },
  addBooking: (booking) => {
    state.bookings = [booking, ...state.bookings];
    persist();
  },
  updateBookingStatus: (ref, status) => {
    const b = state.bookings.find((x) => x.ref === ref);
    if (b) {
      b.status = status;
      b.timeline = [...(b.timeline || []), { label: status, date: new Date().toISOString().split('T')[0] }];
      persist();
    }
  },
  addEnquiry: (enq) => {
    state.enquiries = [enq, ...state.enquiries];
    persist();
  },
  toggleWishlist: (type, id) => {
    const exists = state.wishlist.some((w) => w.type === type && w.id === id);
    state.wishlist = exists
      ? state.wishlist.filter((w) => !(w.type === type && w.id === id))
      : [{ type, id }, ...state.wishlist];
    persist();
    return !exists;
  },
  isWishlisted: (type, id) => state.wishlist.some((w) => w.type === type && w.id === id),
  computeMarkupAmount: (category, baseUSD) => {
    const rule = state.markupRules.find(
      (r) => r.enabled && r.category.toLowerCase() === String(category).toLowerCase()
    );
    if (!rule) return 0;
    return rule.type === 'percent' ? Math.round((baseUSD * rule.value) / 100) : Number(rule.value);
  },
};
