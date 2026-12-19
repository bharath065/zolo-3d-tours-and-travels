# Zolo Tours & Travels — 3D Interactive Landing Page Master Prompt

Copy and paste the prompt below into any AI website builder (Claude, Cursor, Lovable, Bolt, v0, or Antigravity) whenever you want to recreate or adapt this cinematic 3D Earth travel landing page — inspired by the minimalist dark spatial aesthetic of MotionSites' *Space Voyage / Planet Jumping* template.

---

## Reusable Prompt

```text
Build a cinematic, award-winning 3D interactive web application for "Zolo Tours & Travels" inspired by the ultra-minimal dark spatial design language of "Space Voyage / Planet Jumping":

VISUAL DIRECTION & DESIGN SYSTEM:
- Palette: Deep cosmic obsidian (#050608) background, crisp pure white (#F7F9FC) typography, subtle electric cyan (#42E6D5) and warm amber (#F5B963) atmospheric accents, frosted glass panels (backdrop-filter: blur(18px), 1px solid rgba(255,255,255,0.22)).
- Typography: Tall condensed uppercase display headings ('Bebas Neue' / 'Aalto') paired with clean geometric sans body text ('Inter' / 'SF Pro') and subtle monospace coordinates/indices ('Space Grotesk').
- Motion: Staged blur-to-sharp cinematic reveals, smooth cubic-bezier(0.16, 1, 0.3, 1) easing, pointer-reactive 3D perspective card tilt with radial specular glare, and a custom orbital cursor (solid white dot + lagging translucent ring + contextual label like "Enter", "Orbit", "Book").

PRELOADER & BRAND DOCK:
- Brief dark cosmic preloader featuring Zolo's minimal geometric globe-Z logo centered on screen with a thin-weight 0–100% numeric counter at bottom center.
- Once loaded, smoothly dock the logo and wordmark ("ZOLO / TOURS & TRAVELS") into the top-left corner as the 3D scene reveals. (Allow click-to-skip.)

PRIMARY HERO — INTERACTIVE 3D EARTH STAGE (Three.js):
- Full-viewport WebGL Three.js scene loading the local custom 3D model `/models/earth.glb` normalized cleanly to radius 2.0 with crisp ACES Filmic tone mapping, key sunlight, cyan rim light, subtle ambient fill, and anisotropic texture filtering.
- Add a dual-layer custom GLSL Fresnel atmospheric glow halo around Earth, subtle tilted translucent orbital rings, 3-layer deep-space starfield, and animated quadratic Bezier great-circle flight route arcs with traveling light beads connecting destinations.
- Earth rotates continuously when idle and supports smooth damped drag-to-orbit and scroll-to-zoom controls (plus Pause/Resume auto-rotate and Reset View pills).
- Mark 10 iconic global tourist hotspots accurately on the rotating 3D Earth surface using exact lat/lon-to-Cartesian vectors:
  1. Paris, France (CDG)
  2. Santorini, Greece (JTR)
  3. Dubai, UAE (DXB)
  4. Maldives, Indian Ocean (MLE)
  5. Bali, Indonesia (DPS)
  6. Tokyo, Japan (HND)
  7. Sydney, Australia (SYD)
  8. New York, USA (JFK)
  9. Machu Picchu, Peru (CUZ)
  10. Swiss Alps, Switzerland (ZRH)
- Each hotspot has a 3D glowing surface beacon spike, pulsing radar ring, and crisp projected 2D glassmorphic pill label that smoothly fades out behind the far hemisphere.

HERO HUD CHROME:
- Floating glassmorphic pill navbar centered at top: Globe | Destinations | Experiences | Packages | About (solid white active pill with black text) + white "Book a Trip" CTA pill on the right.
- Left vertical destination selector rail showing all 10 numbered hotspots; active item scales up bold with a glowing indicator dot. Hovering rotates the globe preview to that spot; clicking flies straight in.
- Right-side floating 3D tilt portal window ("Featured: [01] Paris") with pointer-reactive perspective tilt, radial glare, coordinates, starting price, and "Enter Spot" hover pill.
- Bottom-left giant condensed display title ("ZOLO" in orbit view, dynamically swapping to the hovered destination name) + eyebrow + tagline.
- Bottom-right clean hairline key-value fact table (<dl>) showing Coordinates, Best Time, Duration, and Starting Price.

INSIDE-THE-DESTINATION 3D TRANSITION & EXPERIENCE:
- Clicking any Earth hotspot, left-rail item, or the Featured portal card smoothly slerps and zooms the 3D camera directly into that exact destination beacon, triggers a brief atmospheric warp flash, and transitions seamlessly into an immersive destination view:
  - Full-bleed dark-moody destination backdrop with pointer-driven 3D parallax depth and subtle slow Ken Burns drift.
  - Giant condensed destination name, coordinates badge, tagline, 3D tilt photo frame card, and hairline fact table.
  - "Signature Moments" 3D tilt glass card grid (3 cards) and "Curated Itinerary" day-by-day 3D perspective card grid (Days 01–06).
  - Bottom "Next Destination" 3D portal jump card, Prev/Next switcher, "Book This Escape" button, and "← Return to Earth" button that flies the camera back out to orbit.

ADDITIONAL 3D-EFFECT SECTIONS:
- Destinations Explorer: Region filter pills (All, Europe, Asia, Islands, Americas, Oceania) with 3D tilt glass cards featuring "Enter 3D View" and "Pin on Globe" actions.
- Experiences: 4 full-bleed cinematic 3D tilt journey pillar cards (After-Dark Skylines, Glass & Lagoon Living, Alpine & Cloud Peaks, Private Wonder Access) that fly straight to their linked hotspot on Earth.
- Packages: 3 luxury tiers (Horizon Escape, Signature Voyage, Private World Pass) presented as 3D holographic tilt cards with specular glare and direct booking triggers.
- About Zolo: Rotating 3D CSS orbital ring emblem card, animated stat tiles, and 3D tilt client testimonial cards.

BOOKING DRAWER & 3D BOARDING PASS:
- Slide-over dark glass booking drawer pre-filled with the active destination and tier (Destination, Tier, Departure Date, Travelers, Name, Email, Custom Notes).
- Submitting reveals an interactive 3D-tilting digital Boarding Pass confirmation card displaying the route codes (HOME → CDG/HND/etc.), passenger name, departure date, tier, and generated reference ID.

TECHNICAL REQUIREMENTS:
- Built with Vite + Vanilla ES Modules + Three.js + GSAP.
- Fully responsive across desktop, tablet, and mobile (clean slide-in mobile menu, adaptive bottom layout, disables custom cursor on touch devices).
- Respect `prefers-reduced-motion`.
- Ensure zero console errors and offline-safe local assets under `/public/models/` and `/public/images/`.
```

---

## Tip for Customizing
- Replace the `DESTINATIONS` array in `src/data/destinations.js` with your client's exact tour locations, real latitude/longitude coordinates, pricing currency (e.g., INR `₹` or USD `$`), and packages.
- Swap any image inside `public/images/` or replace `public/models/earth.glb` with any custom planetary or stylized globe GLB.
