// tensquads Upgraded MVP Visual Demo — Centered Petra Chat -> 45/55 Split Workspace

(function () {
  const store = window.TS_STORE;
  const seenMessageIds = new Set();
  let lastMessageCount = 0;
  let lastThinkingVisible = false;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
  }

  function renderStars(count) {
    return "★".repeat(count) + "☆".repeat(5 - count);
  }

  function avatarHtml(botId, size = "", statusOverride = null, pulsing = false) {
    const bot = store.getState().bots[botId];
    if (!bot) return "";
    const st = statusOverride || bot.status;
    return `
      <span class="squad-avatar ${size} ${pulsing ? "pulsing" : ""}">
        <img src="${esc(bot.avatar)}" alt="${esc(bot.name)}" />
        <span class="status-dot ${esc(st)}"></span>
      </span>
    `;
  }

  // ==================== RIGHT PANE: LIVE SQUAD MISSION RADAR ====================
  function renderMissionRadarInner(s) {
    const t = s.squadTasks;
    const activeCount = [t.machu, t.angkor, t.greenwich].filter((x) => x.status === "running").length;
    const allDone = t.machu.status === "done" && t.angkor.status === "done" && t.greenwich.status === "done";
    const conduitClass = (st) => (st === "done" ? "done" : st === "running" ? "active" : "");

    const specialists = [
      { key: "machu", name: "Machu", role: "Market Radar", task: t.machu },
      { key: "angkor", name: "Angkor", role: "Menu Engine", task: t.angkor },
      { key: "greenwich", name: "Greenwich", role: "Maps & Reviews", task: t.greenwich }
    ];

    return `
      <div class="mission-head">
        <div class="mission-telemetry">
          ${
            allDone
              ? `<span>✓ Squad Synced in 3.4s · All findings handed to Petra</span>`
              : `<span>⚡ Squad Mission Control · ${activeCount || 3} Specialists Active</span>
                 <span class="mono-pill">${t.decisionChecks} Decision 1 checks · 0 out tok</span>`
          }
        </div>
        <span class="badge ${allDone ? "success" : "info"}">${allDone ? "Ready ✓" : "Live Orchestration"}</span>
      </div>

      <div class="mission-body">
        <div class="mission-hub-wrap">
          <div class="mission-hub-node">
            ${avatarHtml("petra", "xs", allDone ? "done" : "running", !allDone)}
            <span>Petra · Orchestrator</span>
          </div>

          <svg class="mission-flow-svg" viewBox="0 0 600 54" preserveAspectRatio="none" aria-hidden="true">
            <path class="conduit-path ${conduitClass(t.machu.status)}" d="M300,2 C300,28 100,18 100,52" />
            <path class="conduit-path ${conduitClass(t.angkor.status)}" d="M300,2 L300,52" />
            <path class="conduit-path ${conduitClass(t.greenwich.status)}" d="M300,2 C300,28 500,18 500,52" />
            <path class="conduit-cross ${t.crossAgentLit ? "lit" : ""}" d="M485,46 C430,30 370,30 315,46" />
          </svg>
        </div>

        <div class="mission-grid">
          ${specialists
            .map((sp) => {
              const isRunning = sp.task.status === "running";
              const isDone = sp.task.status === "done";
              return `
              <div class="telemetry-card ${esc(sp.task.status)}">
                <div class="telemetry-card-head">
                  <div class="telemetry-bot">
                    ${avatarHtml(sp.key, "sm", isDone ? "done" : "running", isRunning)}
                    <div style="min-width:0;">
                      <div class="telemetry-bot-name">${esc(sp.name)}</div>
                      <div class="telemetry-bot-role">${esc(sp.role)}</div>
                    </div>
                  </div>
                  <span class="badge ${isDone ? "success" : "info"}">${esc(sp.task.badge)}</span>
                </div>
                <div class="discovery-chips">
                  ${sp.task.chips
                    .map(
                      (chip) => `
                    <div class="discovery-chip">
                      <span class="chip-dot" aria-hidden="true"></span>
                      <span>${esc(chip)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            `;
            })
            .join("")}
        </div>

        <div class="cross-agent-pill ${t.crossAgentLit ? "lit" : ""}">
          <span>${t.crossAgentLit ? "✓" : "⇢"} Greenwich ⇢ Angkor: Dish Raves ${t.crossAgentLit ? "Synced (4)" : "Pending"}</span>
        </div>
      </div>
    `;
  }

  // ==================== RIGHT PANE: MACHU DOSSIER ====================
  function renderMachuPane(s) {
    const promo = s.approvals["app-lunch-promo"];
    const isApproved = promo.status === "approved";
    const isSkipped = promo.status === "skipped";

    return `
      <div class="openui-card ${isApproved ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            ${avatarHtml("machu", "sm", "done")}
            <span>Day-1 Positioning Dossier &amp; Counter-Offer</span>
            <span class="attr-tag">Prepared by Machu</span>
          </div>
          <span class="badge discovery">5 Soho Rivals · 269 Reviews</span>
        </div>

        <div class="openui-card-body">
          <div class="table-wrap">
            <table class="ts-table">
              <thead>
                <tr>
                  <th>Exploitable Gap</th>
                  <th>Rival Evidence (90d + Deliveroo/Uber Eats)</th>
                  <th>Signal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Slow weekday lunch</strong></td>
                  <td>27 reviews across 3 rivals cite 40+ min waits; Deliveroo mains avg £18.90–£22.00</td>
                  <td><span class="badge success">Launch £12 Lunch</span></td>
                </tr>
                <tr>
                  <td><strong>Blurry PDF allergen menus</strong></td>
                  <td>14 reviews cite missing nut/Kosher clarity at Mezze &amp; Ember / Levant Lane</td>
                  <td><span class="badge info">Angkor Showcase</span></td>
                </tr>
                <tr>
                  <td><strong>Charcoal Lamb pricing</strong></td>
                  <td>Your £19.50 sits £1.50–£4.50 under Cedar House (£21.50) &amp; Al-Qasr (£24.00)</td>
                  <td><span class="badge neutral">Room to Grow</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="pain-quote">
            “Food was nice but waited 45 minutes on a Tuesday lunch break—nearly missed my 2pm meeting.” — Cedar House Soho (2★)
          </div>

          <div class="action-box ${isApproved ? "approved" : ""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong style="color:var(--ts-text-emphasis)">⚡ Proactive Counter-Offer: ${esc(promo.title)}</strong>
              ${
                isApproved
                  ? `<span class="badge success">Published ✓</span>`
                  : promo.status === "executing"
                  ? `<span class="badge info">Publishing…</span>`
                  : isSkipped
                  ? `<span class="badge neutral">Skipped</span>`
                  : `<span class="badge warning">1-Tap Approval</span>`
              }
            </div>
            <div style="font-size:12.5px;color:var(--ts-text-secondary);line-height:18px;">${esc(promo.googlePostCopy)}</div>
            ${
              promo.status === "executing"
                ? `
              <div class="exec-status-bar">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span>${esc(promo.execCaption)}</span>
                  <span style="font-family:var(--ts-font-mono);font-size:11px;">${promo.execProgress}%</span>
                </div>
                <div class="progress-track" style="margin-top:0;">
                  <div class="progress-fill" style="width:${promo.execProgress}%"></div>
                </div>
              </div>
            `
                : ""
            }
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:2px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${
                  promo.status === "pending"
                    ? `
                  <button type="button" class="btn btn-primary btn-sm" data-approve="app-lunch-promo">✓ Approve</button>
                  <button type="button" class="btn btn-outline btn-sm" data-edit-approval="app-lunch-promo">Edit</button>
                  <button type="button" class="btn btn-soft btn-sm" data-skip="app-lunch-promo">Skip</button>
                `
                    : promo.status === "executing"
                    ? `<span style="font-size:12px;color:var(--ts-info-surface-text);">Dispatching across specialists…</span>`
                    : `<span style="font-size:12px;color:var(--ts-text-secondary);">${isApproved ? "Banner synced to Angkor & Offer Post live on Greenwich." : "Archived in Petra memory."}</span>`
                }
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-toggle-machu>
                ${s.machuExpanded ? "Hide 5 Rivals" : "View All 5 Rivals + Delivery Prices"}
              </button>
            </div>
          </div>

          ${
            s.machuExpanded
              ? `
            <div class="table-wrap" style="border:1px solid var(--ts-border-subtle);border-radius:var(--ts-radius-lg);">
              <table class="ts-table">
                <thead>
                  <tr>
                    <th>Soho Rival</th>
                    <th>Rating (90d)</th>
                    <th>Deliveroo Avg</th>
                    <th>Uber Eats Avg</th>
                  </tr>
                </thead>
                <tbody>
                  ${s.machu.rivals
                    .map(
                      (r) => `
                    <tr class="${r.isSelf ? "highlight-row" : ""}">
                      <td><strong>${esc(r.name)}</strong> <span style="color:var(--ts-text-tertiary)">${esc(r.distance)}</span></td>
                      <td><strong>${r.rating.toFixed(1)}★</strong> (${r.reviews90d})</td>
                      <td>${esc(r.deliveroo)}</td>
                      <td>${esc(r.uberEats)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;
  }

  // ==================== RIGHT PANE: ANGKOR INTERACTIVE MENU ====================
  function filterDishes(s) {
    const f = s.angkorFilters;
    return s.dishes.filter((d) => {
      if (f.halal && !d.tags.includes("halal")) return false;
      if (f.kosher && !d.kosherFriendly) return false;
      if (f.nutFree && !d.tags.includes("nut-free")) return false;
      if (f.vegan && !d.tags.includes("vegan")) return false;
      if (f.groupPreset && !d.kosherFriendly) return false;
      return true;
    });
  }

  function renderAngkorPane(s) {
    const lang = s.angkorLang;
    const langMeta = s.languages[lang];
    const isRtl = langMeta.dir === "rtl";
    const visibleDishes = filterDishes(s);
    const hiddenCount = s.dishes.length - visibleDishes.length;
    const f = s.angkorFilters;
    const anyFilter = f.halal || f.kosher || f.nutFree || f.vegan || f.groupPreset;
    const spotlightDish = s.angkorSpotlightDishId ? s.dishes.find((d) => d.id === s.angkorSpotlightDishId) : null;

    return `
      <div class="openui-card ${s.allergensVerified ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            ${avatarHtml("angkor", "sm", "done")}
            <span>Interactive Menu Showcase</span>
            <span class="attr-tag">Built by Angkor · No Ordering in MVP</span>
          </div>
          <button type="button" class="btn ${s.allergensVerified ? "btn-soft" : "btn-outline"} btn-sm" data-verify-allergens>
            ${s.allergensVerified ? "✓ Allergy & Kosher Verified" : "☐ Verify Allergy/Kosher Tags"}
          </button>
        </div>

        <div class="openui-card-body">
          ${
            s.livePromoBanner
              ? `
            <div class="angkor-banner">
              <div>
                <span class="badge success" style="margin-bottom:4px;">Live Promo · Approved in Petra</span>
                <div style="font-size:15.5px;font-weight:600;">${esc(s.livePromoBanner.headline)}</div>
                <div style="font-size:12px;opacity:0.85;">${esc(s.livePromoBanner.subtext)}</div>
              </div>
              <span class="badge caution">Ask Your Server</span>
            </div>
          `
              : ""
          }

          <div class="angkor-controls">
            <div class="angkor-controls-row">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:12px;font-weight:600;color:var(--ts-text-secondary);">Language:</span>
                <div class="segmented" role="radiogroup" aria-label="Menu language">
                  ${Object.entries(s.languages)
                    .map(
                      ([code, info]) => `
                    <button type="button" class="${lang === code ? "active" : ""}" data-angkor-lang="${code}">
                      ${info.flag} ${esc(info.label)}
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
              <span style="font-size:11.5px;color:var(--ts-text-tertiary);">Showing <strong>${visibleDishes.length}</strong> / ${s.dishes.length}</span>
            </div>

            <div class="voice-bar ${s.angkorVoiceActive ? "speaking" : ""} ${isRtl ? "rtl-text" : ""}">
              <button type="button" class="btn btn-primary btn-sm" data-voice-demo>
                🎙️ ${s.angkorVoiceActive ? "Filtering…" : "Simulate Spoken Query"}
              </button>
              <div class="voice-wave" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
              <div style="flex:1;min-width:0;font-size:12px;">
                <div style="font-weight:500;color:var(--ts-text-emphasis)">${esc(langMeta.voicePrompt)}</div>
                ${s.angkorVoiceActive && !s.angkorEvaluating ? `<div style="color:var(--ts-info-surface-text);margin-top:2px;">${esc(langMeta.voiceReply)}</div>` : ""}
              </div>
            </div>

            <div class="filter-pills">
              <button type="button" class="filter-pill group-preset ${f.groupPreset ? "active" : ""}" data-filter="groupPreset">
                👨‍👩‍👧‍👦 3 adults + 1 kid, 1 Kosher
              </button>
              <button type="button" class="filter-pill ${f.halal ? "active" : ""}" data-filter="halal">Halal</button>
              <button type="button" class="filter-pill ${f.kosher ? "active" : ""}" data-filter="kosher">Kosher-Friendly</button>
              <button type="button" class="filter-pill ${f.nutFree ? "active" : ""}" data-filter="nutFree">Nut-Free</button>
              <button type="button" class="filter-pill ${f.vegan ? "active" : ""}" data-filter="vegan">Vegan</button>
              ${anyFilter ? `<button type="button" class="btn btn-soft btn-sm" data-clear-filters>Reset (${hiddenCount} hidden)</button>` : ""}
            </div>
          </div>

          ${
            s.angkorEvaluating
              ? `
            <div class="d1-eval-banner" role="status">
              <span class="thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span>
              <span>${esc(s.angkorEvalText)}</span>
            </div>
          `
              : ""
          }

          ${
            spotlightDish
              ? `
            <div class="spotlight-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div>
                  <span class="badge info">Visual Ingredient Spotlight</span>
                  <strong style="margin-left:6px;font-size:14px;color:var(--ts-text-emphasis);">${esc(spotlightDish.names[lang])} · ${esc(spotlightDish.price)}</strong>
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-spotlight-dish="${esc(spotlightDish.id)}">Hide</button>
              </div>
              <div class="ingredient-grid">
                ${spotlightDish.ingredients
                  .map(
                    (ing) => `
                  <div class="ingredient-tile ${ing.allergen ? "allergen" : ""}">
                    <span style="font-size:18px;line-height:1;">${ing.emoji}</span>
                    <div>
                      <div style="font-size:12px;font-weight:600;color:var(--ts-text-emphasis)">${esc(ing.name)}</div>
                      <div style="font-size:11px;color:var(--ts-text-secondary)">${esc(ing.note)}</div>
                      ${ing.allergen ? `<span class="badge danger" style="margin-top:3px;height:18px;font-size:10px;">Allergen: ${esc(ing.allergenLabel)}</span>` : ""}
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>
              <div style="font-size:11.5px;color:var(--ts-text-secondary);">
                Safety note: Please confirm severe allergies with your server before ordering.
              </div>
            </div>
          `
              : ""
          }

          <div class="menu-grid ${isRtl ? "rtl-text" : ""} ${s.angkorEvaluating ? "evaluating" : ""}">
            ${visibleDishes
              .map((d) => {
                const allergens = d.ingredients.filter((i) => i.allergen).map((i) => i.allergenLabel);
                const isSelected = s.angkorSpotlightDishId === d.id;
                return `
                <article class="dish-card ${d.soldOut ? "sold-out" : ""} ${isSelected ? "spotlight-selected" : ""}" data-spotlight-dish="${esc(d.id)}" tabindex="0" role="button">
                  <div class="dish-media" style="background:${d.fallbackGrad}">
                    <img src="${esc(d.image)}" alt="${esc(d.names[lang])}" loading="lazy" onerror="this.style.display='none'" />
                    <div class="dish-media-badges">
                      <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <span class="badge neutral" style="background:rgba(13,13,13,0.75);color:#fff;">${esc(d.category)}</span>
                        ${d.soldOut ? `<span class="badge danger" style="background:#e02e2a;color:#fff;">Sold Out</span>` : ""}
                      </div>
                      <span class="dish-price-pill">${esc(d.price)}</span>
                    </div>
                  </div>
                  <div class="dish-body">
                    <h3 class="dish-title">${esc(d.names[lang])}</h3>
                    <p class="dish-desc">${esc(d.descs[lang])}</p>
                    <div class="dish-tags">
                      ${d.kosherFriendly ? `<span class="badge success">Kosher-Style</span>` : `<span class="badge neutral">Meat + Dairy</span>`}
                      ${d.tags.includes("nut-free") ? `<span class="badge info">Nut-Free</span>` : ""}
                      ${allergens.length ? `<span class="badge warning">${esc(allergens.join(", "))}</span>` : `<span class="badge success">Top-Allergen Free</span>`}
                    </div>
                    <div class="dish-rave-box">
                      <div class="dish-rave-head">
                        <span>⭐ Read Rave · from Greenwich</span>
                        <span>${esc(d.rave.author)}</span>
                      </div>
                      <div>${esc(d.rave.quote)}</div>
                    </div>
                    <div style="font-size:11.5px;font-weight:500;color:var(--ts-link);margin-top:2px;">
                      ${isSelected ? "▲ Visual Ingredients Open Above" : "Tap for Visual Ingredient Spotlight →"}
                    </div>
                  </div>
                </article>
              `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== RIGHT PANE: GREENWICH REVIEWS ====================
  function renderGreenwichPane(s) {
    const revCard = s.approvals["app-review-2star"];
    const marcus = s.reviews.find((r) => r.id === "rev-marcus");
    const isReplied = marcus && marcus.status === "replied_approved";
    const autoReviews = s.reviews.filter((r) => r.status === "auto_replied");
    const syncedRaves = s.reviews.filter((r) => r.raveSynced);

    return `
      <div class="openui-card ${isReplied ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            ${avatarHtml("greenwich", "sm", isReplied ? "done" : "waiting")}
            <span>Google Maps &amp; Reviews Snapshot</span>
            <span class="attr-tag">From Greenwich</span>
          </div>
          <span class="badge success">4.7 ★ · 214 Reviews</span>
        </div>

        <div class="openui-card-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="badge success">✓ ${autoReviews.length} Five-Star Reviews Auto-Replied</span>
            <span class="badge caution">⭐ ${syncedRaves.length} Dish Raves Synced → Angkor</span>
            <span class="badge info">📍 ${s.googlePosts.length} Live Google Maps Post${s.googlePosts.length > 1 ? "s" : ""}</span>
          </div>

          <!-- 2★ Escalation -->
          <div class="action-box ${isReplied ? "approved" : "escalated"}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>Marcus T. <span class="stars">${renderStars(2)}</span> <span style="font-weight:400;color:var(--ts-text-tertiary)">· Friday night</span></strong>
              ${
                isReplied
                  ? `<span class="badge success">Replied · Owner Approved ✓</span>`
                  : revCard.status === "executing"
                  ? `<span class="badge info">Posting…</span>`
                  : revCard.status === "skipped"
                  ? `<span class="badge neutral">Skipped</span>`
                  : `<span class="badge warning">Escalated (1–3★ Guardrail)</span>`
              }
            </div>
            <div style="font-size:12.5px;">“${esc(marcus.text)}”</div>
            <div style="padding:8px 10px;border-radius:var(--ts-radius-md);background:var(--ts-surface);border-left:3px solid ${isReplied ? "var(--ts-green-400)" : "var(--ts-orange-400)"};font-size:12.5px;color:var(--ts-text-secondary);">
              <strong style="color:var(--ts-text-emphasis);font-size:11px;display:block;margin-bottom:2px;">${isReplied ? "PUBLISHED REPLY" : "DRAFTED DE-ESCALATION REPLY"}</strong>
              ${esc(revCard.replyDraft)}
            </div>
            ${
              revCard.status === "executing"
                ? `
              <div class="exec-status-bar">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span>${esc(revCard.execCaption)}</span>
                  <span style="font-family:var(--ts-font-mono);font-size:11px;">${revCard.execProgress}%</span>
                </div>
                <div class="progress-track" style="margin-top:0;">
                  <div class="progress-fill" style="width:${revCard.execProgress}%"></div>
                </div>
              </div>
            `
                : revCard.status === "pending"
                ? `
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px;">
                <button type="button" class="btn btn-primary btn-sm" data-approve="app-review-2star">✓ Approve Reply</button>
                <button type="button" class="btn btn-outline btn-sm" data-edit-approval="app-review-2star">Edit</button>
                <button type="button" class="btn btn-soft btn-sm" data-skip="app-review-2star">Skip</button>
              </div>
            `
                : ""
            }
          </div>

          <!-- Auto-Replied 5★ Feed -->
          ${autoReviews
            .map(
              (r) => `
            <div style="padding:10px 12px;border-radius:var(--ts-radius-lg);background:var(--ts-surface-secondary);border:1px solid var(--ts-border-subtle);font-size:12.5px;">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
                <strong>${esc(r.author)} <span class="stars">★★★★★</span></strong>
                <span class="badge success">Auto-Replied · Rave Synced</span>
              </div>
              <div style="color:var(--ts-text-secondary)">“${esc(r.text)}”</div>
            </div>
          `
            )
            .join("")}

          <!-- Google Business Profile Posts -->
          <div style="border-top:1px solid var(--ts-border-subtle);padding-top:10px;display:flex;flex-direction:column;gap:8px;">
            <strong style="font-size:12px;color:var(--ts-text-secondary);text-transform:uppercase;letter-spacing:0.4px;">Google Maps Posts</strong>
            ${s.googlePosts
              .map(
                (p) => `
              <div style="padding:10px 12px;border-radius:var(--ts-radius-lg);background:var(--ts-surface-secondary);border:1px solid var(--ts-border-subtle);font-size:12.5px;">
                <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:3px;">
                  <strong style="color:var(--ts-text-emphasis)">${esc(p.title)}</strong>
                  <span class="badge success">${esc(p.status)}</span>
                </div>
                <div style="color:var(--ts-text-secondary)">${esc(p.body)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomApprovalCard(s, approvalId) {
    const card = s.approvals[approvalId];
    if (!card) return "";
    const isApproved = card.status === "approved";

    return `
      <div class="openui-card ${isApproved ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            ${avatarHtml("petra", "sm", "done")}
            <span>${esc(card.title)}</span>
            <span class="attr-tag">Petra Guardrail</span>
          </div>
          <span class="badge ${isApproved ? "success" : "warning"}">${isApproved ? "Published ✓" : "1-Tap Approval"}</span>
        </div>
        <div class="openui-card-body">
          <div style="font-size:13px;">${esc(card.googlePostCopy)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${
              card.status === "pending"
                ? `
              <button type="button" class="btn btn-primary btn-sm" data-approve="${esc(card.id)}">✓ Approve &amp; Publish</button>
              <button type="button" class="btn btn-outline btn-sm" data-edit-approval="${esc(card.id)}">Edit</button>
              <button type="button" class="btn btn-soft btn-sm" data-skip="${esc(card.id)}">Skip</button>
            `
                : `<span class="badge success">Synced to Angkor &amp; Greenwich</span>`
            }
          </div>
        </div>
      </div>
    `;
  }

  // ==================== RIGHT PANE MASTER ====================
  function renderCanvasStage(s) {
    const canvas = document.getElementById("canvas-stage");
    if (!s.splitOpen) {
      canvas.innerHTML = "";
      return;
    }

    const tabs = [
      { id: "radar", label: "⚡ Live Squad" },
      { id: "machu", label: "Machu · Dossier", locked: s.onboardingStep < 4 && s.squadTasks.machu.status !== "done" },
      { id: "angkor", label: "Angkor · Menu", locked: s.onboardingStep < 4 && s.squadTasks.angkor.status !== "done" },
      { id: "greenwich", label: "Greenwich · Reviews", locked: s.onboardingStep < 4 && s.squadTasks.greenwich.status !== "done" }
    ];

    let bodyHtml = "";
    if (s.activeCanvasTab === "radar") {
      const t = s.squadTasks;
      const allDone = t.machu.status === "done" && t.angkor.status === "done" && t.greenwich.status === "done";
      bodyHtml = `<div class="mission-card ${allDone ? "synced" : ""}" id="squad-mission-card">${renderMissionRadarInner(s)}</div>`;
    } else if (s.activeCanvasTab === "machu") {
      bodyHtml = renderMachuPane(s);
    } else if (s.activeCanvasTab === "angkor") {
      bodyHtml = renderAngkorPane(s);
    } else if (s.activeCanvasTab === "greenwich") {
      bodyHtml = renderGreenwichPane(s);
    }

    const prevScroll = canvas.querySelector(".canvas-scroll")?.scrollTop || 0;

    canvas.innerHTML = `
      <div class="canvas-head">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:12px;font-weight:600;color:var(--ts-text-emphasis);">Petra's Live Workspace</span>
        </div>
        <div class="canvas-tabs" role="tablist" aria-label="Squad workspace results">
          ${tabs
            .map(
              (tb) => `
            <button
              type="button"
              role="tab"
              class="canvas-tab ${s.activeCanvasTab === tb.id ? "active" : ""}"
              data-focus-canvas="${tb.id}"
              ${tb.locked ? "disabled" : ""}
            >
              ${esc(tb.label)}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="canvas-scroll" id="canvas-scroll">${bodyHtml}</div>
    `;

    const sc = document.getElementById("canvas-scroll");
    if (sc && prevScroll > 0 && !s.angkorSpotlightDishId) sc.scrollTop = prevScroll;
  }

  // ==================== LEFT PANE: PETRA CHAT ====================
  function renderQuickChips(s) {
    const dis = s.isBusy ? "disabled" : "";
    if (s.onboardingStep === 1) {
      return `<button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Saffron & Cedar — Soho, London">✨ Saffron &amp; Cedar — Soho, London</button>`;
    }
    if (s.onboardingStep === 2) {
      return `<button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Upload existing PDF menu + link Google Maps">📄 Upload existing PDF menu + link Google Maps</button>`;
    }
    if (s.onboardingStep === 3) {
      return `<button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Auto-reply 4–5★, ask me on 1–3★ & promos, require my sign-off on allergy/Kosher tags">🛡️ Auto-reply 4–5★, ask me on 1–3★ &amp; promos, require sign-off on allergy/Kosher tags</button>`;
    }

    const lamb = s.dishes.find((d) => d.id === "dish-lamb");
    const lambLabel = lamb && lamb.soldOut ? "Put Charcoal Lamb Platter back in stock" : "Mark Charcoal Lamb Platter sold out";

    return `
      <button type="button" class="prompt-chip" ${dis} data-quick-send="${esc(lambLabel)}">🔥 ${esc(lambLabel)}</button>
      <button type="button" class="prompt-chip" ${dis} data-quick-send="Show me this week's competitor pulse">📊 Weekly competitor pulse</button>
      <button type="button" class="prompt-chip" ${dis} data-focus-canvas="angkor">🍽️ Test Angkor Menu</button>
      <button type="button" class="prompt-chip" ${dis} data-quick-send="Publish a 10% off weekend mezze board post">📣 Weekend mezze post</button>
    `;
  }

  function renderBgSquadStripInner(s) {
    const bgLabel = (st) => (st === "running" ? "Working…" : st === "done" ? "Ready ✓" : "Standby");
    const bgClass = (st) => (st === "running" ? "active" : st === "done" ? "done" : "");
    return `
      <span class="bg-bot-pill ${bgClass(s.bgStatus.machu)}">${avatarHtml("machu", "xs", s.bgStatus.machu)}<span>Machu · ${bgLabel(s.bgStatus.machu)}</span></span>
      <span class="bg-bot-pill ${bgClass(s.bgStatus.angkor)}">${avatarHtml("angkor", "xs", s.bgStatus.angkor)}<span>Angkor · ${bgLabel(s.bgStatus.angkor)}</span></span>
      <span class="bg-bot-pill ${bgClass(s.bgStatus.greenwich)}">${avatarHtml("greenwich", "xs", s.bgStatus.greenwich)}<span>Greenwich · ${bgLabel(s.bgStatus.greenwich)}</span></span>
    `;
  }

  function renderPetraStage(s) {
    document.getElementById("workspace-name").textContent = s.restaurantDisplay;
    document.getElementById("workspace-sub").textContent = `· ${s.neighborhoodDisplay}`;

    const shortcutBtn = document.getElementById("onboarding-shortcut-btn");
    if (s.onboardingStep < 4) {
      shortcutBtn.textContent = "Skip to Onboarded →";
      shortcutBtn.dataset.shortcutAction = "skip";
    } else {
      shortcutBtn.textContent = "↺ Restart";
      shortcutBtn.dataset.shortcutAction = "restart";
    }

    const prevFeed = document.getElementById("chat-feed");
    const prevScrollTop = prevFeed ? prevFeed.scrollTop : 0;
    const msgIncreased = s.chatMessages.length > lastMessageCount;
    const thinkingAppeared = Boolean(s.petraThinking) && !lastThinkingVisible;

    if (s.chatMessages.length < lastMessageCount) {
      seenMessageIds.clear();
    }

    const stage = document.getElementById("petra-stage");
    stage.innerHTML = `
      <div class="chat-column">
        <div class="petra-header-bar">
          <div class="petra-identity">
            ${avatarHtml("petra", "lg", s.petraThinking ? "running" : "done", Boolean(s.petraThinking))}
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--ts-text-emphasis);">Petra · Your Restaurant Squad</div>
              <div style="font-size:11.5px;color:var(--ts-text-secondary);">Talk strictly to Petra · Specialists work live on the right</div>
            </div>
          </div>
          <div class="bg-squad-strip" id="bg-squad-strip">${renderBgSquadStripInner(s)}</div>
        </div>

        <div class="chat-feed" id="chat-feed">
          ${s.chatMessages
            .map((m) => {
              const isOwner = m.sender === "owner";
              const isNew = !seenMessageIds.has(m.id);
              seenMessageIds.add(m.id);

              let extraHtml = "";
              if (m.handoff) {
                const isFocused = s.splitOpen && s.activeCanvasTab === m.handoff.tab;
                extraHtml = `
                  <button type="button" class="handoff-pill ${isFocused ? "active-focus" : ""}" data-focus-canvas="${esc(m.handoff.tab)}" data-switch-mobile="true">
                    <span style="display:inline-flex;align-items:center;gap:8px;">
                      ${avatarHtml(m.handoff.bot, "xs", "done")}
                      <span>${esc(m.handoff.label)}</span>
                    </span>
                  </button>
                `;
              } else if (m.openui && m.openui.type === "custom-approval") {
                extraHtml = renderCustomApprovalCard(s, m.openui.approvalId);
              }

              return `
                <div class="chat-msg ${isOwner ? "owner" : "bot"} ${isNew ? "msg-enter" : ""}" data-msg-id="${esc(m.id)}">
                  ${isOwner ? "" : avatarHtml("petra", "", "done")}
                  <div class="chat-msg-body">
                    <div class="chat-meta">
                      <strong>${isOwner ? "You (Owner)" : "Petra"}</strong>
                      <span>${esc(m.time)}</span>
                    </div>
                    <div class="chat-bubble">${formatInline(m.text)}</div>
                    ${extraHtml}
                  </div>
                </div>
              `;
            })
            .join("")}

          ${
            s.petraThinking
              ? `
            <div class="chat-msg bot msg-enter" id="petra-thinking-msg">
              ${avatarHtml("petra", "", "running", true)}
              <div class="chat-msg-body">
                <div class="thinking-bubble">
                  <span class="thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span>${esc(s.petraThinking.label)}</span>
                </div>
              </div>
            </div>
          `
              : ""
          }
        </div>

        <div class="chat-composer-wrap">
          <div class="quick-prompts">${renderQuickChips(s)}</div>
          <form class="composer-form" id="petra-composer">
            <input
              type="text"
              class="composer-input"
              id="petra-input"
              ${s.isBusy ? "disabled" : ""}
              placeholder="${s.isBusy ? "Petra is working…" : s.onboardingStep < 4 ? "Tap a quick reply above or type your answer..." : "Message Petra (e.g. Mark Charcoal Lamb Platter sold out...)"}"
              autocomplete="off"
            />
            <button type="submit" class="btn btn-primary btn-sm" ${s.isBusy ? "disabled" : ""}>Send</button>
          </form>
        </div>
      </div>
    `;

    const feed = document.getElementById("chat-feed");
    if (feed) {
      if (msgIncreased || thinkingAppeared) feed.scrollTop = feed.scrollHeight;
      else feed.scrollTop = prevScrollTop;
    }

    lastMessageCount = s.chatMessages.length;
    lastThinkingVisible = Boolean(s.petraThinking);
  }

  // ==================== INSPECTOR, DIALOGS & SHELL SYNC ====================
  function renderInspector(s) {
    const drawer = document.getElementById("inspector-drawer");
    drawer.className = "inspector-drawer" + (s.inspectorOpen ? " open" : "");
    document.getElementById("d1-toggle").setAttribute("aria-pressed", String(s.inspectorOpen));

    const latestLatency = s.decisionLogs[0] ? s.decisionLogs[0].latencyMs : 184;
    document.getElementById("d1-latency-tag").textContent = `${latestLatency}ms · 0 tok`;
    if (!s.inspectorOpen) return;

    document.getElementById("inspector-body").innerHTML = `
      <div style="padding:10px 12px;border-radius:var(--ts-radius-lg);background:var(--ts-discovery-surface);color:var(--ts-discovery-surface-text);font-size:12px;line-height:17px;">
        <strong>gemini-decision-1 (System-1)</strong><br/>
        Fast structured routing &amp; guardrails (~170–235ms, <strong>0 output tokens</strong>, calibrated confidence bars) behind Petra and her background squad.
      </div>
      ${s.decisionLogs
        .map(
          (ev) => `
        <div class="d1-event">
          <div class="d1-event-top">
            <span class="badge discovery">${esc(ev.bot)}</span>
            <span class="d1-metrics">${ev.latencyMs}ms · 0 out tok · ${esc(ev.time)}</span>
          </div>
          <div style="font-size:12.5px;font-weight:600;color:var(--ts-text-emphasis)">${esc(ev.task)}</div>
          ${ev.scores
            .map(
              (sc, idx) => `
            <div class="d1-bar-row">
              <div class="d1-bar-label">
                <span style="${idx === 0 ? "font-weight:600;color:var(--ts-text-emphasis)" : "color:var(--ts-text-tertiary)"}">${esc(sc.label)}</span>
                <span>${(sc.prob * 100).toFixed(0)}%</span>
              </div>
              <div class="d1-bar-track">
                <div class="d1-bar-fill ${idx > 0 ? "secondary" : ""}" style="width:${(sc.prob * 100).toFixed(0)}%"></div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
        )
        .join("")}
    `;
  }

  function syncSplitShell(s) {
    const splitEl = document.getElementById("workspace-split");
    splitEl.classList.toggle("split-open", s.splitOpen);
    splitEl.dataset.mobilePane = s.mobilePane;

    const mobileBar = document.getElementById("mobile-pane-bar");
    mobileBar.hidden = !s.splitOpen;
    mobileBar.querySelectorAll("[data-mobile-pane]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mobilePane === s.mobilePane);
    });
  }

  function syncDialogs(s) {
    const editDialog = document.getElementById("edit-dialog");
    if (s.editingApprovalId) {
      const card = s.approvals[s.editingApprovalId];
      if (card) {
        document.getElementById("edit-dialog-title").textContent = `Edit Draft · ${card.title}`;
        document.getElementById("edit-draft-textarea").value =
          card.replyDraft !== undefined ? card.replyDraft : card.googlePostCopy;
        if (!editDialog.open) editDialog.showModal();
      }
    } else if (editDialog.open) {
      editDialog.close();
    }
  }

  function renderToasts(s) {
    document.getElementById("toast-stack").innerHTML = s.toasts
      .map((t) => `<div class="toast" role="status">${esc(t.message)}</div>`)
      .join("");
  }

  function render(s, hint = "full") {
    syncSplitShell(s);

    // Zero-jitter incremental patch for Live Squad Mission Radar ticks!
    if (hint === "mission-tick") {
      const missionCard = document.getElementById("squad-mission-card");
      const bgStrip = document.getElementById("bg-squad-strip");
      if (missionCard) {
        const t = s.squadTasks;
        const allDone = t.machu.status === "done" && t.angkor.status === "done" && t.greenwich.status === "done";
        missionCard.className = "mission-card" + (allDone ? " synced" : "");
        missionCard.innerHTML = renderMissionRadarInner(s);
      }
      if (bgStrip) {
        bgStrip.innerHTML = renderBgSquadStripInner(s);
      }
      renderInspector(s);
      return;
    }

    // Canvas-only update (zero chat flicker when clicking right-pane tabs or filters)
    if (hint === "canvas-only") {
      renderCanvasStage(s);
      renderInspector(s);
      document.querySelectorAll(".handoff-pill").forEach((pill) => {
        pill.classList.toggle("active-focus", pill.dataset.focusCanvas === s.activeCanvasTab);
      });
      return;
    }

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeBtn === s.theme);
    });
    renderPetraStage(s);
    renderCanvasStage(s);
    renderInspector(s);
    renderToasts(s);
    syncDialogs(s);
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener("click", (e) => {
    const themeBtn = e.target.closest("[data-theme-btn]");
    if (themeBtn) {
      store.setTheme(themeBtn.dataset.themeBtn);
      return;
    }

    if (e.target.closest("#d1-toggle") || e.target.closest("#inspector-close")) {
      store.toggleInspector();
      return;
    }

    const shortcutBtn = e.target.closest("#onboarding-shortcut-btn");
    if (shortcutBtn) {
      if (shortcutBtn.dataset.shortcutAction === "skip") store.skipToOnboarded();
      else store.restartOnboarding();
      return;
    }

    const mobilePaneBtn = e.target.closest("button[data-mobile-pane]");
    if (mobilePaneBtn) {
      store.setMobilePane(mobilePaneBtn.dataset.mobilePane);
      return;
    }

    const focusCanvasBtn = e.target.closest("[data-focus-canvas]");
    if (focusCanvasBtn) {
      store.focusCanvasTab(focusCanvasBtn.dataset.focusCanvas, focusCanvasBtn.dataset.switchMobile === "true");
      return;
    }

    const quickSend = e.target.closest("[data-quick-send]");
    if (quickSend) {
      store.sendOwnerMessage(quickSend.dataset.quickSend);
      return;
    }

    const approveBtn = e.target.closest("[data-approve]");
    if (approveBtn) {
      store.approveCard(approveBtn.dataset.approve);
      return;
    }

    const skipBtn = e.target.closest("[data-skip]");
    if (skipBtn) {
      store.skipCard(skipBtn.dataset.skip);
      return;
    }

    const editBtn = e.target.closest("[data-edit-approval]");
    if (editBtn) {
      store.openEditApproval(editBtn.dataset.editApproval);
      return;
    }

    if (e.target.closest("[data-toggle-machu]")) {
      store.toggleMachuExpanded();
      return;
    }

    if (e.target.closest("[data-verify-allergens]")) {
      store.verifyAllergens();
      return;
    }

    const langBtn = e.target.closest("[data-angkor-lang]");
    if (langBtn) {
      store.setAngkorLang(langBtn.dataset.angkorLang);
      return;
    }

    if (e.target.closest("[data-voice-demo]")) {
      store.triggerVoiceDemo();
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      store.toggleAngkorFilter(filterBtn.dataset.filter);
      return;
    }

    if (e.target.closest("[data-clear-filters]")) {
      store.clearAngkorFilters();
      return;
    }

    const spotlightBtn = e.target.closest("[data-spotlight-dish]");
    if (spotlightBtn) {
      store.selectSpotlightDish(spotlightBtn.dataset.spotlightDish);
      const sc = document.getElementById("canvas-scroll");
      if (sc && store.getState().angkorSpotlightDishId) sc.scrollTop = 0;
      return;
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "petra-composer") {
      e.preventDefault();
      const input = document.getElementById("petra-input");
      if (input && input.value.trim()) {
        store.sendOwnerMessage(input.value);
        input.value = "";
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const editDialog = document.getElementById("edit-dialog");
    editDialog.addEventListener("close", () => {
      const rv = editDialog.returnValue;
      editDialog.returnValue = "";
      const id = store.getState().editingApprovalId;
      if (rv === "save" && id) {
        const val = document.getElementById("edit-draft-textarea").value.trim();
        if (val) store.saveEditedApproval(id, val);
      } else if (id) {
        store.getState().editingApprovalId = null;
      }
    });

    store.subscribe(render);
    render(store.getState(), "full");
  });
})();
