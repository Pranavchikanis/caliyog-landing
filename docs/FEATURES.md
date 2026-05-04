## Must-Have (MVP)

### 1. Minimalist Sticky Header
- Description: A fixed top navigation bar containing the brand logo and a single anchor link jumping directly to the pricing section.
- Purpose: Keeps the brand visible at all times and allows high-intent users to bypass informational sections and immediately view the cost.
- Implementation Notes: Restrict the height to 50-60px to preserve valuable mobile screen real estate. Ensure a subtle drop shadow appears upon scrolling to separate it from the body content.

### 2. High-Impact Hero Section
- Description: The uppermost section featuring a mobile-optimized background visual (outdoor/HYROX action), a clear value proposition, and a prominent WhatsApp CTA button.
- Purpose: Instantly hooks the Instagram visitor within the first 3 seconds, communicating exactly what Caliyog is and driving immediate action.
- Implementation Notes: Use CSS background overlays (darkened gradient) to ensure headline text remains legible over the background visual. Optimize image assets aggressively for fast 3G/4G loading.

### 3. Floating WhatsApp CTA
- Description: A persistent WhatsApp icon button anchored to the bottom-right corner of the viewport.
- Purpose: Ensures the primary conversion action is never more than a thumb-tap away, regardless of how far the user has scrolled down the page.
- Implementation Notes: Apply a high CSS z-index to keep it layered above all other page elements. Style using the recognizable WhatsApp green hex code for immediate visual association.

### 4. Smart Pre-filled WhatsApp Links
- Description: Integration of the `wa.me` deep link format configured with URL-encoded, pre-written text (e.g., initiating the chat with "Hi, I want to join the next Caliyog batch").
- Purpose: Eliminates friction in the conversion funnel. Users do not have to think about what to type, drastically reducing drop-off rates at the messaging stage.
- Implementation Notes: Apply this link structure to every CTA button on the page. Use slightly different pre-filled messages depending on which button was clicked (e.g., "Hi, I have a question about the ₹6,000 plan") for basic lead tracking.

### 5. Quick-Scan Pricing & Batch Table
- Description: A static, high-contrast grid displaying morning timings (6:00 AM – 9:00 AM) and evening timings (5:00 PM – 8:00 PM) alongside pricing tiers (₹6,000/month to ₹24,000/year).
- Purpose: Directly answers the most common purchasing questions immediately, pre-qualifying leads before they click the WhatsApp button.
- Implementation Notes: Structure as a two-column flexbox or CSS grid that fits entirely within a standard mobile width. Do not use horizontal scrolling. Use bolding to highlight the annual savings.

### 6. Bullet-Based "Why Us" Section
- Description: A scannable list of core benefits highlighting outdoor training, the community aspect, and the HYROX/calisthenics performance focus over traditional machine-based gyms.
- Purpose: Differentiates Caliyog from local competitors and builds desire through visually digestible, easily readable value points.
- Implementation Notes: Replace standard HTML bullet points with custom, high-contrast SVG icons (like checkmarks or kettlebells) to improve visual hierarchy and scannability. Keep descriptions under two lines per point.

### 7. Local Trust & Map Deep Link
- Description: A small footer or lower-page section clearly stating the Sangli location with a direct hyperlink to the official Google Maps pin.
- Purpose: Validates the physical existence of the gym, builds local trust, and helps the prospect verify commute feasibility without leaving the landing page flow.
- Implementation Notes: Do not embed an interactive Google Map iframe, as it will negatively impact mobile page load speeds. Use a stylized text link or static map image that opens the native map app on the user's phone.

---

## Nice-to-Have

### 1. Sticky Urgency Banner
- Description: A thin, dismissible top bar sitting just below or above the sticky header, announcing a limited number of slots for the upcoming batch.
- Purpose: Injects FOMO (Fear Of Missing Out) and urgency, accelerating the visitor's decision to initiate the WhatsApp chat right now rather than later.
- Implementation Notes: Keep the text extremely concise (under 8 words). Use a contrasting accent color (like bright yellow or red) to draw the eye without clashing with the brand.

### 2. FAQ Accordion
- Description: A collapsible list of 3-4 frequently asked questions (e.g., "Do I need calisthenics experience?").
- Purpose: Addresses and overcomes remaining user objections seamlessly without cluttering the mobile viewport with a wall of text.
- Implementation Notes: Ensure the touch targets for expanding/collapsing the accordions are a minimum of 44x44px for thumb-friendly interaction. 

### 3. Vertical Video Social Proof Snippet
- Description: A short, muted-by-default, vertical (9:16 aspect ratio) video embedded on the page showing a current member's training or brief testimonial.
- Purpose: Leverages high-converting social proof in a format the user is already accustomed to (since they arrived via Instagram Reels/Stories).
- Implementation Notes: Use an HTML5 `<video>` tag with `playsinline`, `muted`, and `loop` attributes. Keep the file size under 2MB, or use a static thumbnail with a play button overlay that triggers a lightweight lightbox.

### 4. Scroll-Triggered Progress Bar
- Description: A minimal horizontal line at the very top of the browser window that fills up as the user scrolls down the page.
- Purpose: Provides subtle visual feedback regarding the page length, encouraging the user to continue scrolling to the bottom.
- Implementation Notes: Use lightweight, native JavaScript linked to the window scroll event. Ensure the bar color aligns with the primary brand palette.
