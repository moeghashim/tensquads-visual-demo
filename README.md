# tensquads — Upgraded MVP Visual Demo

An interactive, zero-build, frontend-only visual demo of the locked **tensquads** 4-bot MVP system (**Petra**, **Machu**, **Angkor**, and **Greenwich** — explicitly **no Kyoto** and **no menu ordering/cart**), styled directly with the official `tensquads-ui` design tokens, typography (`IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono`), light/dark themes, and squadmate portraits.

## Sample Restaurant
**Saffron & Cedar** — Modern Levantine & Charcoal Grill (42 Berwick St, Soho, London W1F 8RT).

## What's Interactive
1. **Petra (Owner Chat + OpenUI Cards — Primary View)**
   - Embedded OpenUI Competitor Gap snapshot from Machu.
   - **1-Tap Approval Cards** (`Approve & Publish` / `Edit Draft` / `Skip`):
     - Approving **15-Min Express Charcoal Lunch (£14.50)** live-publishes a promo banner on **Angkor** and a Google Maps Offer Post on **Greenwich**.
     - Approving **Marcus T.'s 2★ De-escalation** immediately updates the review in **Greenwich** from *Escalated* to *Replied (Owner Approved)*.
   - **Quick Prompts & Free-Text Composer**: Try *"Mark the lamb platter sold out"* to immediately toggle the Charcoal Lamb Platter's Sold Out badge on Angkor, or type a custom promo to generate a new 1-tap Approval Card.
2. **Machu (Market Positioning & Competitor Intel)**
   - Day-1 Positioning Dossier: Top 5 Soho rivals with Google Maps ratings + best-effort UK Deliveroo / Uber Eats pricing, Price & Menu Gap Matrix, Competitor Pain-Point Map with real-style review counts & quotes, Competitor Strength Map, and Weekly Market Pulse.
3. **Angkor (Futuristic Interactive Menu — Showcase Only, No Ordering)**
   - Click any dish for a **Visual Ingredient & Allergen Breakdown** modal (`<dialog>`).
   - **Multi-Language Switcher** (`English`, `العربية` with RTL, `Español`, `Français`) + **Simulated Spoken Query** bar.
   - **Smart Dietary, Religious & Group Filtering** (`Halal`, `Kosher-Friendly`, `Nut-Free`, `Vegan`, and preset **3 adults + 1 kid, 1 Kosher**).
   - **"Read Rave"** dish social proof synced from Greenwich + live promo banner synced from Petra.
4. **Greenwich (Google Maps & Reviews)**
   - Auto-replied 4–5★ reviews in brand voice, 2★ review escalated to Petra, Google Business Profile card (hours, Angkor link, live Google Posts), and dish raves synced to Angkor.
5. **Gemini Decision 1 Inspector**
   - Toggle **"Inspect Decision 1"** in the topbar to watch live System-1 decision calls (~170–235ms, `0 output tokens`, calibrated probability bars) update as you click Approve, filter Angkor, or message Petra.

## How to Preview
No build step or `npm install` is required!

- **Option 1 (Direct File Open):** Open `index.html` directly in Chrome, Safari, or Arc.
- **Option 2 (Local Static Server — recommended for clean origin):**
  ```bash
  cd /Users/moe/.gemini/antigravity/scratch/tensquads-visual-demo
  npx serve -l 4173 .
  ```
  Then open `http://localhost:4173`.
