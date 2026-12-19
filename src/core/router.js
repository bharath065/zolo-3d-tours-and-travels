/**
 * Lightweight SPA Router using History API (with safe hash fallback on file://)
 * Keeps the persistent Three.js 3D Earth mounted across EVERY route!
 */

const routeListeners = new Set();

export function getCurrentPath() {
  if (window.location.protocol === 'file:') {
    return (window.location.hash.replace(/^#/, '') || '/').split('?')[0];
  }
  const p = window.location.pathname || '/';
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
}

export function navigate(path, { replace = false } = {}) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (window.location.protocol === 'file:') {
    window.location.hash = `#${clean}`;
  } else if (window.location.pathname !== clean) {
    if (replace) window.history.replaceState({}, '', clean);
    else window.history.pushState({}, '', clean);
  }
  routeListeners.forEach((fn) => fn(clean));
}

export function onRouteChange(fn) {
  routeListeners.add(fn);
  return () => routeListeners.delete(fn);
}

window.addEventListener('popstate', () => {
  const p = getCurrentPath();
  routeListeners.forEach((fn) => fn(p));
});

window.addEventListener('hashchange', () => {
  if (window.location.protocol === 'file:') {
    const p = getCurrentPath();
    routeListeners.forEach((fn) => fn(p));
  }
});

/**
 * Resolve any required route from the full platform inventory.
 */
export function matchRoute(path) {
  if (path === '/' || path === '/globe') return { type: 'orbit' };
  if (path === '/discover' || path === '/trending') return { type: 'panel', panel: 'discover' };
  if (path === '/destinations') return { type: 'panel', panel: 'destinations' };
  if (path.startsWith('/destinations/')) return { type: 'dest', slug: path.slice('/destinations/'.length) };

  if (path === '/packages') return { type: 'panel', panel: 'packages', category: 'All' };
  if (path.startsWith('/packages/')) {
    const seg = path.slice('/packages/'.length);
    const catMap = {
      domestic: 'Domestic',
      international: 'International',
      honeymoon: 'Honeymoon',
      family: 'Family',
      educational: 'Educational',
      cruise: 'Cruise',
      spiritual: 'Pilgrimage',
      luxury: 'Luxury',
      corporate: 'Corporate',
      wedding: 'Honeymoon',
      europe: 'Europe',
      customised: 'Customized',
    };
    if (catMap[seg]) return { type: 'panel', panel: 'packages', category: catMap[seg] };
    return { type: 'package-detail', slug: seg };
  }

  if (path === '/group-tours') return { type: 'panel', panel: 'groups' };
  if (path === '/search') return { type: 'panel', panel: 'search-hub' };
  if (path === '/booking') return { type: 'panel', panel: 'booking-hub' };
  if (path === '/services') return { type: 'panel', panel: 'services' };
  if (path === '/visa') return { type: 'panel', panel: 'visa' };
  if (path === '/forex') return { type: 'panel', panel: 'forex' };
  if (path === '/offers') return { type: 'panel', panel: 'offers' };
  if (path === '/enquiry') return { type: 'panel', panel: 'planner' };
  if (path === '/about' || path === '/contact' || path === '/faq') return { type: 'panel', panel: 'about', section: path.slice(1) };
  if (path === '/blog') return { type: 'panel', panel: 'blog' };
  if (path.startsWith('/blog/')) return { type: 'panel', panel: 'blog', slug: path.slice('/blog/'.length) };
  if (path === '/privacy-policy' || path === '/terms' || path === '/cancellation-policy') {
    return { type: 'panel', panel: 'legal', path };
  }

  if (path === '/auth/login') return { type: 'panel', panel: 'auth', mode: 'login' };
  if (path === '/auth/register') return { type: 'panel', panel: 'auth', mode: 'register' };

  if (path === '/dashboard' || path.startsWith('/dashboard/')) {
    return { type: 'panel', panel: 'dashboard', tab: path.split('/')[2] || 'overview' };
  }

  if (path === '/b2b/login') return { type: 'panel', panel: 'b2b-login' };
  if (path === '/b2b' || path.startsWith('/b2b/')) {
    return { type: 'panel', panel: 'b2b', tab: path.split('/')[2] || 'overview' };
  }

  if (path === '/admin' || path.startsWith('/admin/')) {
    return { type: 'panel', panel: 'admin', tab: path.split('/')[2] || 'overview' };
  }

  return { type: 'not-found', path };
}
