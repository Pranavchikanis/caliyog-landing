# UI/UX Specification Document: Mobile-First Fitness Landing Page

## 1. Design System (Tokens & Rules)

### 1.1 Color System (Tailwind Configuration)
*   **Backgrounds:** 
    *   Primary: `bg-zinc-950` (`#09090b`)
    *   Secondary Surfaces: `bg-zinc-900` (`#18181b`)
    *   Tertiary Surfaces: `bg-zinc-800` (`#27272a`)
*   **Typography:**
    *   Primary Text: `text-white` (`#ffffff`)
    *   Secondary Text: `text-zinc-400` (`#a1a1aa`)
*   **Accent Colors:**
    *   Primary CTA (Neon Yellow): `bg-[#EFFF00]` / `text-[#EFFF00]`
    *   Secondary CTA / Active States (Vibrant Orange): `bg-[#FF5A1F]` / `text-[#FF5A1F]`
*   **Usage Rules:**
    *   **CTA Hierarchy:** Primary CTA buttons must use `bg-[#EFFF00]` with `text-zinc-950`. Secondary links/buttons use `text-[#FF5A1F]`.
    *   **States:** Default `opacity-100`, Active/Touch `active:scale-95 active:brightness-90`.
    *   **Contrast:** `#EFFF00` on `#09090b` exceeds WCAG AAA. White text on `zinc-950` exceeds WCAG AAA.

### 1.2 Typography
*   **Font Families:**
    *   Headings: `font-oswald` (Oswald) - uppercase, bold, aggressive.
    *   Body: `font-montserrat` (Montserrat) - highly legible sans-serif.
*   **Font Scale (Mobile-First):**
    *   H1 (Hero): `text-4xl` (36px) to `text-5xl` (48px)
    *   H2 (Section): `text-3xl` (30px)
    *   H3 (Card/Item): `text-xl` (20px)
    *   Body Primary: `text-base` (16px)
    *   Body Secondary/Legal: `text-sm` (14px)
*   **Formatting Rules:**
    *   Headings must be `uppercase font-bold tracking-tighter leading-none`.
    *   Body text must be `font-medium tracking-normal leading-relaxed text-zinc-400`.
    *   Strictly no light text variants (e.g., `font-light` or `font-thin`).

### 1.3 Spacing System
*   **Base Unit:** 4px (Standard Tailwind scale).
*   **Tokens:**
    *   Section Vertical Padding: `py-16` (64px) or `py-20` (80px).
    *   Card Inner Padding: `p-6` (24px).
    *   Vertical Rhythm (Gap between text): `space-y-4` (16px) or `space-y-2` (8px).

---

## 2. Layout & Grid System (Mobile-First)

*   **Base Viewport Constraint:** Designed for 360px – 420px logical width.
*   **Container Structure:** 
    *   App wrapper: `w-full min-h-screen bg-zinc-950 text-white font-montserrat overflow-x-hidden relative pb-24` (pb-24 reserves space for the sticky CTA).
    *   Content Constraint: `max-w-md mx-auto px-5`.
*   **Grid flow:** Strict single-column layout `flex flex-col`.
*   **Scrolling:** Vertical flow only. Any horizontal elements (like testimonials) must utilize `overflow-x-auto snap-x snap-mandatory hide-scrollbar` with safe padding.

---

## 3. Component Specifications (Atomic Level)

### 3.1 Sticky CTA Button (Primary Conversion Element)
*   **Purpose:** Persistent conversion anchor routing to WhatsApp.
*   **Visual Structure:** Floating element docked to bottom safe area.
*   **Tailwind Classes:** `fixed bottom-4 left-4 right-4 z-50 h-14 bg-[#EFFF00] text-zinc-950 font-oswald font-bold text-xl uppercase tracking-tight rounded-md flex items-center justify-center shadow-[0_0_20px_rgba(239,255,0,0.2)] transition-transform duration-200`.
*   **Touch Behavior:** `active:scale-95`.
*   **Text:** "JOIN NOW ON WHATSAPP" with inline SVG WhatsApp icon (`w-6 h-6 mr-2`).

### 3.2 Hero Section
*   **Purpose:** First impression, instant value proposition.
*   **Visual Structure:** 85vh height, bottom-aligned text overlay over a gritty workout visual.
*   **Tailwind Classes:**
    *   Container: `relative w-full h-[85vh] flex flex-col justify-end px-5 pb-12`.
    *   Background Image: `absolute inset-0 w-full h-full object-cover z-0 filter contrast-125 saturate-50`.
    *   Overlay: `absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent z-10`.
    *   Content Wrapper: `relative z-20 flex flex-col gap-3`.
    *   Headline: `text-5xl font-oswald font-bold uppercase text-white tracking-tighter leading-[0.9]`.

### 3.3 Feature Cards ("Why Us")
*   **Purpose:** Scannable benefits.
*   **Visual Structure:** Vertically stacked cards.
*   **Tailwind Classes:** `w-full bg-zinc-900 rounded-2xl p-6 flex flex-col gap-3 border border-zinc-800/50`.
*   **Elements:** 
    *   Icon container: `w-12 h-12 rounded-full bg-zinc-800 text-[#EFFF00] flex items-center justify-center`.
    *   Heading: `text-xl font-oswald uppercase text-white`.
    *   Body: `text-sm text-zinc-400 leading-relaxed`.

### 3.4 Pricing Section (Strict Vertical Stack)
*   **Purpose:** Clear tier display to pre-qualify leads.
*   **Visual Structure:** Standard cards vs. Highlighted "Recommended" card.
*   **Tailwind Classes (Standard Card):** `bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4`.
*   **Tailwind Classes (Recommended Card):** `bg-zinc-900 border-2 border-[#EFFF00] rounded-2xl p-6 flex flex-col gap-4 relative shadow-[0_0_15px_rgba(239,255,0,0.1)]`.
*   **Elements:**
    *   Price Text: `text-4xl font-oswald font-bold text-[#EFFF00]`.
    *   List Items: `flex items-center gap-2 text-sm text-zinc-300` (Use `w-4 h-4 text-[#FF5A1F]` for checkmarks).

### 3.5 Testimonials (Scrollable Horizontal)
*   **Purpose:** Social proof via authentic quotes.
*   **Visual Structure:** Horizontal swipeable row.
*   **Tailwind Classes:**
    *   Container: `flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6 -mx-5 px-5 hide-scrollbar`.
    *   Card: `snap-center min-w-[280px] bg-zinc-800 p-5 rounded-2xl border border-zinc-700/50`.

---

## 4. Page Section Wireframe (Mobile-First Hierarchy)

1.  **Fixed UI:** Sticky WhatsApp CTA (z-index 50).
2.  **Section 1: Hero (0-85vh)** -> Gritty BG, Heavy Headline, Subtext, Inline Primary CTA.
3.  **Section 2: Core Philosophy / Features** -> 3 Vertically stacked `bg-zinc-900` cards.
4.  **Section 3: Pricing & Batches** -> Section Heading -> Stacked Cards (Monthly vs. Annual) -> "Tap to Secure Slot" prompts inside cards.
5.  **Section 4: The Community (Testimonials)** -> Horizontal swipe row of member quotes.
6.  **Section 5: Trainer/Gym Gallery** -> 2-column tight grid of 4 authentic, gritty images (no padding between images: `grid grid-cols-2 gap-1`).
7.  **Footer:** Logo, copyright, pure text deep-link to Google Maps.

---

## 5. Interaction & Motion Guidelines

*   **Touch Targets:** All buttons, map links, and accordions must be `min-h-[48px] min-w-[48px]`.
*   **Spacing:** Minimum `gap-4` (16px) between interactive elements to prevent mis-taps.
*   **Thumb-Friendly Zones:** All primary CTAs are placed in the bottom 30% of the screen.
*   **Allowed Animations:** 
    *   Scroll Reveal: Apply `opacity-0 translate-y-4` by default. Using Intersection Observer, apply `opacity-100 translate-y-0 transition-all duration-400 ease-out` when in view.
    *   Active State: `active:scale-[0.98] transition-transform duration-75` applied to all buttons.
*   **Avoid:** Hover effects (e.g., `hover:bg-zinc-800`), parallax scrolling, or layout-shifting animations.

---

## 6. Accessibility & Usability Constraints

*   **Color Contrast:** 
    *   `text-zinc-400` on `bg-zinc-900` has a ratio of 4.5:1 (Meets WCAG AA for normal text).
    *   `text-[#EFFF00]` on `bg-zinc-900` has a ratio of 12.8:1 (Meets WCAG AAA).
*   **Font Size:** Hard minimum of `text-sm` (14px) for any descriptive text. Primary actions use `text-lg` (18px) or `text-xl` (20px).
*   **Outdoor Glare Optimization:** The UI relies entirely on ultra-high contrast (Neon on Black / White on Black) to remain visible under direct sunlight on mobile screens.

---

## 7. Performance Constraints

*   **Max Page Load Target:** <2.5 seconds on 3G/4G networks.
*   **Image Pipeline:** 
    *   All raster graphics MUST be served in `.webp` format.
    *   Hero image: Load eagerly (`loading="eager"`), aggressive compression (max 150kb).
    *   Below-fold images/gallery: Native browser lazy loading (`loading="lazy" decode="async"`).
*   **DOM Complexity:** Keep nesting under 8 levels deep per component. Avoid heavy wrapper `<div>` chains.
*   **CSS:** Utilize PurgeCSS/Tailwind JIT compiler to ensure the final CSS payload is < 15kb. No heavy external icon fonts; use inline SVGs only.

---

## 8. Developer Handoff Notes (Tailwind-Ready)

**Tailwind `tailwind.config.js` Extensions Required:**
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#EFFF00',
          orange: '#FF5A1F',
        }
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    }
  }
}
```

**Utility Class Injection Guidelines:**
*   **Deep Linking:** WhatsApp links must strictly follow `href="https://wa.me/[NUMBER]?text=[URL_ENCODED_STRING]"`.
*   **Hidden Scrollbars (Testimonials):** 
    Inject standard CSS utility into global stylesheet:
    `.hide-scrollbar::-webkit-scrollbar { display: none; }`
    `.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`
*   **No Custom CSS:** Rely exclusively on Tailwind utility classes for margins, padding, typography, and flexbox manipulation to ensure maintenance speed.
