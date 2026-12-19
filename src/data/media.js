/**
 * Centralized image manifest for Zolo Tours & Travels.
 * Uses local WebP 2560x1440 heroes, crisp 960x600 card WebPs, JPEG fallbacks,
 * and distinct secondary gallery photographs per destination.
 */

const CORE_SLUGS = [
  'paris',
  'santorini',
  'dubai',
  'maldives',
  'bali',
  'tokyo',
  'sydney',
  'new-york',
  'machu-picchu',
  'swiss-alps',
];

export const HERO_MEDIA = Object.fromEntries(
  CORE_SLUGS.map((slug) => [
    slug,
    {
      heroWebp: `./images/hero/${slug}.webp`,
      heroFallback: `./images/${slug}.jpg`,
      cardWebp: `./images/cards/${slug}.webp`,
    },
  ])
);

export const GALLERY_MEDIA = {
  paris: [
    { src: './images/hero/paris.webp', fallback: './images/paris.jpg', alt: 'Illuminated Eiffel Tower and Seine twilight panorama' },
    { src: './images/gallery/paris-2.webp', fallback: './images/paris.jpg', alt: 'Classic Parisian rooftops and historic avenues' },
  ],
  santorini: [
    { src: './images/hero/santorini.webp', fallback: './images/santorini.jpg', alt: 'Oia whitewashed cliffs overlooking the Aegean caldera' },
    { src: './images/gallery/santorini-editorial.webp', fallback: './images/santorini.jpg', alt: 'Santorini blue hour candlelit domes above dark sapphire sea' },
  ],
  dubai: [
    { src: './images/hero/dubai.webp', fallback: './images/dubai.jpg', alt: 'Dubai skyline and Burj Khalifa illuminated at night' },
    { src: './images/gallery/singapore.webp', fallback: './images/dubai.jpg', alt: 'Futuristic waterfront illumination reflecting across bay waters' },
  ],
  maldives: [
    { src: './images/hero/maldives.webp', fallback: './images/maldives.jpg', alt: 'Overwater villas spanning a turquoise Maldivian lagoon' },
    { src: './images/gallery/maldives-2.webp', fallback: './images/maldives.jpg', alt: 'Aerial ring of luxury lagoon bungalows across shallow reefs' },
  ],
  bali: [
    { src: './images/hero/bali.webp', fallback: './images/bali.jpg', alt: 'Tegallalang emerald rice terraces in Ubud, Bali' },
    { src: './images/gallery/bali-2.webp', fallback: './images/bali.jpg', alt: 'Cascading volcanic highland rice paddies in tropical mist' },
    { src: './images/gallery/bali-editorial.webp', fallback: './images/bali.jpg', alt: 'Ancient misty Balinese temple surrounded by dawn terraces' },
  ],
  tokyo: [
    { src: './images/hero/tokyo.webp', fallback: './images/tokyo.jpg', alt: 'Glowing Tokyo skyline overlooking Shinjuku towers at night' },
    { src: './images/gallery/tokyo-editorial.webp', fallback: './images/tokyo.jpg', alt: 'Neon Shinjuku canyon framed by Mount Fuji at twilight' },
  ],
  sydney: [
    { src: './images/hero/sydney.webp', fallback: './images/sydney.jpg', alt: 'Sydney Opera House illuminated across harbour waters at night' },
    { src: './images/gallery/sydney-2.webp', fallback: './images/sydney.jpg', alt: 'Wide harbour skyline view of Sydney Opera House and city lights' },
  ],
  'new-york': [
    { src: './images/hero/new-york.webp', fallback: './images/new-york.jpg', alt: 'Aerial view of illuminated Manhattan skyscraper grid at night' },
    { src: './images/gallery/new-york-editorial.webp', fallback: './images/new-york.jpg', alt: 'Golden twilight view above Midtown Manhattan and the Hudson River' },
  ],
  'machu-picchu': [
    { src: './images/hero/machu-picchu.webp', fallback: './images/machu-picchu.jpg', alt: 'Ancient Machu Picchu stone citadel cradled in Andean peaks' },
    { src: './images/gallery/machu-picchu-2.webp', fallback: './images/machu-picchu.jpg', alt: 'Misty mountain ridge sunrise above Aguas Calientes' },
    { src: './images/gallery/machu-picchu-editorial.webp', fallback: './images/machu-picchu.jpg', alt: 'Silver dawn clouds drifting across Machu Picchu terraces' },
  ],
  'swiss-alps': [
    { src: './images/hero/swiss-alps.webp', fallback: './images/swiss-alps.jpg', alt: 'High-altitude Swiss Alps peaks catching twilight alpenglow' },
    { src: './images/gallery/swiss-alps-2.webp', fallback: './images/swiss-alps.jpg', alt: 'Sweeping alpine ridgelines rising above pine valleys' },
  ],
  jaipur: [
    { src: './images/gallery/jaipur.webp', fallback: './images/dubai.jpg', alt: 'Hawa Mahal sandstone palace illuminated against twilight sky' },
  ],
  singapore: [
    { src: './images/gallery/singapore.webp', fallback: './images/tokyo.jpg', alt: 'Marina Bay waterfront skyline glowing after dusk' },
  ],
};

export function getHeroSources(slug) {
  if (HERO_MEDIA[slug]) return HERO_MEDIA[slug];
  if (slug === 'jaipur' || slug === 'rajasthan' || slug === 'udaipur') {
    return { heroWebp: './images/gallery/jaipur.webp', heroFallback: './images/gallery/jaipur.webp', cardWebp: './images/gallery/jaipur.webp' };
  }
  if (slug === 'singapore') {
    return { heroWebp: './images/gallery/singapore.webp', heroFallback: './images/gallery/singapore.webp', cardWebp: './images/gallery/singapore.webp' };
  }
  return { heroWebp: './images/hero/swiss-alps.webp', heroFallback: './images/swiss-alps.jpg', cardWebp: './images/cards/swiss-alps.webp' };
}

/**
 * Preload and decode an image URL before revealing a destination transition.
 * Falls back cleanly so a broken asset never leaves a blank screen.
 */
const decodedCache = new Map();

export function preloadAndDecodeImage(src, fallbackSrc = '') {
  if (!src) return Promise.resolve(fallbackSrc);
  if (decodedCache.has(src)) return Promise.resolve(decodedCache.get(src));

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    const finish = (resolvedUrl) => {
      decodedCache.set(src, resolvedUrl);
      resolve(resolvedUrl);
    };

    const timer = setTimeout(() => finish(fallbackSrc || src), 4500);

    img.onload = async () => {
      clearTimeout(timer);
      try {
        if (typeof img.decode === 'function') await img.decode();
      } catch {
        // Ignore decode warning if browser already rendered buffer
      }
      finish(src);
    };

    img.onerror = () => {
      clearTimeout(timer);
      if (fallbackSrc && fallbackSrc !== src) {
        const fb = new Image();
        fb.onload = () => finish(fallbackSrc);
        fb.onerror = () => finish(src);
        fb.src = fallbackSrc;
      } else {
        finish(src);
      }
    };

    img.src = src;
  });
}
