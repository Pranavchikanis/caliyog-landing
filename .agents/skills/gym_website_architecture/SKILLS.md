# SKILLS.md - Engineering Guidelines for Autonomous Agents

## 1. Core Principles
*   **Mobile-First Mandate:** All development must originate from mobile viewport dimensions. Desktop styling is strictly an additive enhancement.
*   **Stateless Architecture:** The application is entirely stateless. Do not introduce any data persistence, user sessions, or complex data flow architectures.
*   **YAGNI (You Aren't Gonna Need It):** Implement only what is explicitly required for the current landing page section. Anticipatory architecture is prohibited.
*   **Zero Backend:** The system is exclusively a client-facing UI shell. Backend complexity is strictly forbidden.

## 2. Technology Constraints
*   **Framework:** Next.js App Router (`/app` directory).
*   **Library:** React 18+ Functional Components ONLY. Class components are prohibited.
*   **Styling:** Tailwind CSS ONLY. External CSS files, SCSS, and CSS-in-JS (Styled Components, Emotion) are prohibited.
*   **Prohibited Entities:**
    *   No Next.js API Routes (`/app/api/...` or `/pages/api/...`).
    *   No Server Actions.
    *   No databases or ORMs (Prisma, Drizzle, etc.).
    *   No Authentication systems (NextAuth, Clerk, etc.).
    *   No external state management libraries (Redux, Zustand, Jotai, MobX).

## 3. Directory Structure (Strict)
Adhere precisely to this structure. Deviation is prohibited.

```text
/app
  layout.tsx       // Root layout, minimal wrapper
  page.tsx         // Entry point, orchestrates sections
/components
  /ui              // Reusable atomic primitives (buttons, typography)
  /sections        // Large page segments
    Hero.tsx
    Features.tsx
    Pricing.tsx
    Testimonials.tsx
    ContactCTA.tsx
/lib
  utils.ts         // Pure utility functions only (e.g., clsx/tailwind-merge wrapper)
/public
  // Static assets only
```
*   **Rule:** Every logical section of the landing page MUST exist as an isolated file within `/components/sections`.
*   **Rule:** `app/page.tsx` must act solely as an orchestrator, importing and stacking components from `/components/sections`. It must not contain raw HTML structure beyond component composition.

## 4. Component Architecture
*   **Modularity:** One primary component per file.
*   **Size Limit:** Maximum 150 lines of code per component file. Refactor into smaller sub-components if exceeded.
*   **Isolation:** Components must not depend on the internal state or structure of sibling components.
*   **Required Sections (Must Implement):**
    *   `Hero`: High-impact visual, primary value proposition, primary CTA.
    *   `Features`: Scannable list of benefits.
    *   `Pricing`: Clear tier visualization.
    *   `ContactCTA`: Persistent or high-visibility lead capture mechanism (WhatsApp deep link).

## 5. Tailwind CSS Rules
*   **Mobile-First Flow:** Base classes define mobile styling. Use `sm:`, `md:`, `lg:`, `xl:` prefixes to scale upwards.
    *   **Prohibited:** Designing for desktop base and using `max-md:` down-scaling.
*   **Utility Composition:** Utilize standard Tailwind utility classes.
*   **Arbitrary Values:** Avoid arbitrary values (e.g., `w-[345px]`). Rely on the standard Tailwind spacing scale (`w-4`, `w-8`, `w-full`) unless specifically instructed otherwise for a highly custom element.
*   **No Inline Styles:** The `style={{...}}` prop is strictly prohibited.
*   **Custom CSS:** Avoid modifying `globals.css` unless defining root CSS variables or base layer overrides.

## 6. Responsiveness & UX
*   **Base Width:** Design logic must prioritize a ~360px viewport width.
*   **Touch Targets:** Any interactive element (button, link) must have a minimum interactive area of 48x48 pixels.
*   **Scrolling:** Implement smooth vertical scrolling. Horizontal scrolling is prohibited unless explicitly defined for a specific carousel component (and must hide scrollbars).
*   **Visibility:** The primary conversion action (CTA) must be visible or easily accessible (e.g., sticky placement) at all times on mobile viewports.

## 7. State Management Rules
*   **Default:** Zero state. Prefer static, declarative UI rendering.
*   **Permitted:** React `useState` hook for strictly localized, ephemeral UI toggles (e.g., mobile menu open/close, accordion expand/collapse).
*   **Prohibited:** React Context (`createContext`, `useContext`) is forbidden. Prop drilling is acceptable given the shallow required component tree.

## 8. Performance Constraints
*   **Images:** Must use the Next.js `<Image />` component (`next/image`) for all raster graphics.
*   **Loading:** Ensure Next.js images utilize appropriate `loading="lazy"` (default) or `priority` attributes based on viewport position (e.g., Hero image requires `priority`).
*   **Dependencies:** Do not install heavy third-party animation libraries (Framer Motion, GSAP) or complex UI toolkits (Material UI, Ant Design, Chakra UI). Rely on Tailwind CSS transitions and transforms.

## 9. Code Quality Standards
*   **Typing:** Use TypeScript natively. Define explicit interfaces for component props. Avoid `any` types.
*   **Naming:** Use PascalCase for React components and files. Use camelCase for variables and functions.
*   **Clean Code:**
    *   No commented-out dead code.
    *   No `console.log` statements in final output.
    *   Remove unused imports.
*   **Formatting:** Maintain consistent indentation and structural organization within component files.

## 10. Prohibited Practices (Explicit List)
*   **NO** backend logic or API interactions.
*   **NO** API routes (`/api`).
*   **NO** authentication flows or libraries.
*   **NO** third-party UI component frameworks (e.g., Material UI, Radix, Headless UI). Build from scratch using Tailwind.
*   **NO** CSS-in-JS libraries.
*   **NO** large utility/helper abstractions. Keep `lib/utils.ts` minimal.

## 11. Completion Criteria (Definition of Done)
1.  **Architecture:** Application runs entirely statically via Next.js App Router. No backend dependencies exist.
2.  **Modularity:** `app/page.tsx` cleanly composes modular sections from `/components/sections`.
3.  **Responsiveness:** The layout renders perfectly at 360px width without horizontal overflow.
4.  **Styling:** 100% of styling is executed via Tailwind CSS utility classes following a mobile-first paradigm.
5.  **Quality:** Directory strictly adheres to Section 3. No dead code, comments, or linting errors exist.
