# tensquads — Petra-Only MVP Visual Demo

An interactive, zero-build, frontend-only visual demo of **tensquads'** core UX principle: **Petra is the only interface the restaurant owner sees.** **Machu**, **Angkor** (showcase only — no ordering in MVP), and **Greenwich** run quietly in the background and deliver attributed OpenUI cards right inside Petra's single conversation stream.

## Interactive 60-Second Flow
1. **Onboarding Conversation with Petra** (1-click chips or free-text, plus **"Skip to Onboarded State"** in the topbar):
   - **Q1:** Restaurant & neighborhood (`Saffron & Cedar — Soho, London`)
   - **Q2:** Existing PDF menu + Google Maps link → triggers live background squad progress pills (`Machu`, `Angkor`, `Greenwich`)
   - **Q3:** Guardrails & approval rules (`Auto-reply 4–5★, ask me on 1–3★ & promos, require sign-off on allergy/Kosher tags`)
2. **Attributed OpenUI Cards inside Petra's Chat**:
   - **Prepared by Machu:** Day-1 Positioning Dossier (5 Soho rivals + Deliveroo/Uber Eats averages, review complaints) + proactive counter-offer (`Launch 15-Min £12 Express Lunch`) with `[Approve]` `[Edit]` `[Skip]`.
   - **Built by Angkor (No Ordering in MVP):** Embedded menu preview with **Owner Allergy/Kosher Verification** toggle + **`Test Interactive Menu`** modal (`<dialog>`) supporting `EN/AR/ES/FR`, spoken voice query simulation, `"3 adults + 1 kid, 1 Kosher"` group filtering, Visual Ingredient Spotlight, and Greenwich `"Read Raves"`.
   - **From Greenwich:** Google Maps & Reviews snapshot showing auto-replied 5★ reviews, dish raves synced to Angkor, and a 2★ escalation with 1-tap `[Approve Reply]`.
3. **Ongoing Petra Chat + Gemini Decision 1 Inspector**:
   - Try *"Mark Charcoal Lamb Platter sold out"* or toggle **"Inspect Decision 1"** in the topbar to watch live System-1 calls (~170–235ms, `0 output tokens`).

## Preview
- **Live GitHub Pages:** https://moeghashim.github.io/tensquads-visual-demo/
- **Local:** Open `index.html` directly or run `npx serve -l 4173 .`.
