export const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function attachTilt(el, maxDeg = 12) {
  if (!el || el.dataset.tiltBound === '1') return;
  if (prefersReducedMotion()) return;
  el.dataset.tiltBound = '1';

  el.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * (maxDeg * 2);
    const rotX = (0.5 - py) * (maxDeg * 2);

    el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(8px)`;
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  });

  el.addEventListener('pointerleave', () => {
    el.style.transform = '';
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '25%');
  });
}

export function bindTiltCards(root = document, portalCard = null) {
  root.querySelectorAll('.tilt-3d').forEach((el) => {
    attachTilt(el, Number(el.dataset.tilt) || 12);
  });
  if (portalCard) attachTilt(portalCard, 18);
}

export function initOrbitalCursor(cursorEl, cursorLabel) {
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!supportsFinePointer || !cursorEl) return;

  document.body.classList.add('has-custom-cursor');
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let ox = cx;
  let oy = cy;

  window.addEventListener('pointermove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    cursorEl.classList.add('is-visible');
    const interactive = e.target.closest?.('[data-cursor]');
    if (interactive) {
      cursorLabel.textContent = interactive.dataset.cursor;
      cursorEl.classList.add('is-active');
    } else {
      cursorEl.classList.remove('is-active');
    }
  });

  document.addEventListener('mouseleave', () => cursorEl.classList.remove('is-visible'));

  const animateCursor = () => {
    ox += (cx - ox) * 0.22;
    oy += (cy - oy) * 0.22;
    cursorEl.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  requestAnimationFrame(animateCursor);
}

let toastTimer = null;
export function showToast(message) {
  let toast = document.getElementById('zolo-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'zolo-toast';
    toast.className = 'zolo-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

export function loadWishlist() {
  try {
    const raw = localStorage.getItem('zolo_wishlist_v1');
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveWishlist(items) {
  try {
    localStorage.setItem('zolo_wishlist_v1', JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}
