// tensquads Upgraded MVP Visual Demo — Petra-Only Single-Interface Renderer

(function () {
  const store = window.TS_STORE;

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

  // ==================== ATTRIBUTED OPENUI CARDS INSIDE PETRA ====================
  function renderBgProgressCard(s) {
    const t = s.squadTasks;
    const allDone = t.machu.status === "done" && t.angkor.status === "done" && t.greenwich.status === "done";
    const rows = [
      { bot: "machu", name: "Machu", role: "Market Intel", task: t.machu },
      { bot: "angkor", name: "Angkor", role: "Interactive Menu", task: t.angkor },
      { bot: "greenwich", name: "Greenwich", role: "Google Maps & Reviews", task: t.greenwich }
    ];

    return `
      <div class="openui-card ${allDone ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            <span>⚡ Squad Dispatch · Working in Parallel</span>
            <span class="attr-tag">3 Background Specialists</span>
          </div>
          <span class="badge ${allDone ? "success" : "info"}">${allDone ? "Ready ✓" : "Working…"}</span>
        </div>
        <div class="openui-card-body">
          <div class="bg-progress-list">
            ${rows
              .map((r) => {
                const isRunning = r.task.status === "running";
                const isDone = r.task.status === "done";
                return `
                <div class="bg-progress-row">
                  <div class="bg-progress-top">
                    <div class="bg-progress-left">
                      ${avatarHtml(r.bot, "sm", isDone ? "done" : "running", isRunning)}
                      <strong style="color:var(--ts-text-emphasis)">${esc(r.name)}</strong>
                      <span style="font-size:11.5px;color:var(--ts-text-tertiary)">· ${esc(r.role)}</span>
                    </div>
                    <span class="badge ${isDone ? "success" : "info"}">${isDone ? "Ready ✓" : `${r.task.progress}%`}</span>
                  </div>
                  <div class="bg-progress-caption">${esc(r.task.caption)}</div>
                  <div class="progress-track">
                    <div class="progress-fill ${isDone ? "done" : ""}" style="width:${r.task.progress}%"></div>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderMachuDossierCard(s) {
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
          <!-- Compact Gaps & Complaints -->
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
            “Food was nice but waited 45 minutes on a Tuesday lunch break—nearly missed my 2pm meeting.” — Cedar House Soho (2★) · 1 of 27 similar complaints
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

          <!-- Proactive Counter-Offer 1-Tap Approval -->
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
        </div>
      </div>
    `;
  }

  function renderAngkorPreviewCard(s) {
    const previewDishes = s.dishes.slice(0, 3);
    const soldOutCount = s.dishes.filter((d) => d.soldOut).length;

    return `
      <div class="openui-card ${s.allergensVerified ? "approved" : ""}">
        <div class="openui-card-head">
          <div class="openui-attribution">
            ${avatarHtml("angkor", "sm", "done")}
            <span>Interactive Menu Preview</span>
            <span class="attr-tag">Built by Angkor · No Ordering in MVP</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${s.livePromoBanner ? `<span class="badge success">£12 Lunch Banner Live</span>` : ""}
            ${soldOutCount > 0 ? `<span class="badge danger">${soldOutCount} Sold Out</span>` : `<span class="badge neutral">7 Dishes · 4 Languages</span>`}
          </div>
        </div>

        <div class="openui-card-body">
          ${
            s.livePromoBanner
              ? `
            <div style="padding:9px 12px;border-radius:var(--ts-radius-lg);background:linear-gradient(135deg,#181818,#2b241d);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <div>
                <div style="font-size:11px;opacity:0.8;">LIVE PROMO BANNER · SYNCED FROM PETRA</div>
                <div style="font-size:13.5px;font-weight:600;">${esc(s.livePromoBanner.headline)}</div>
              </div>
              <span class="badge caution">Ask Your Server</span>
            </div>
          `
              : ""
          }

          <div class="mini-dish-strip">
            ${previewDishes
              .map(
                (d) => `
              <div class="mini-dish ${d.soldOut ? "sold-out" : ""}">
                <div class="mini-dish-img" style="background:${d.fallbackGrad}">
                  <img src="${esc(d.image)}" alt="${esc(d.names.en)}" loading="lazy" onerror="this.style.display='none'" />
                </div>
                <div class="mini-dish-meta">
                  <div style="display:flex;justify-content:space-between;gap:4px;">
                    <strong style="color:var(--ts-text-emphasis);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(d.names.en)}</strong>
                    <span>${esc(d.price)}</span>
                  </div>
                  <div style="font-size:11px;color:var(--ts-text-secondary);">
                    ${d.soldOut ? `<span style="color:var(--ts-danger-surface-text);font-weight:600;">Sold Out</span>` : d.kosherFriendly ? "Kosher-Style · Nut-Free" : "Halal · Contains Dairy"}
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:4px;">
            <button type="button" class="btn ${s.allergensVerified ? "btn-soft" : "btn-outline"} btn-sm" data-verify-allergens>
              ${s.allergensVerified ? "✓ Allergy & Kosher Tags Verified by Owner" : "☐ Verify Allergy & Kosher Tags (Required)"}
            </button>

            <button type="button" class="btn btn-primary btn-sm" data-open-angkor-modal>
              ✨ Test Interactive Menu (EN/AR/ES/FR + Group Filter) →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderGreenwichSnapshotCard(s) {
    const revCard = s.approvals["app-review-2star"];
    const marcus = s.reviews.find((r) => r.id === "rev-marcus");
    const isReplied = marcus && marcus.status === "replied_approved";
    const autoCount = s.reviews.filter((r) => r.status === "auto_replied").length;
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
            <span class="badge success">✓ ${autoCount} Five-Star Reviews Auto-Replied</span>
            <span class="badge caution">⭐ ${syncedRaves.length} Dish Raves Synced → Angkor</span>
            <span class="badge info">📍 ${s.googlePosts.length} Live Google Maps Post${s.googlePosts.length > 1 ? "s" : ""}</span>
          </div>

          <!-- Highlighted Auto-Replied 5★ & Rave -->
          <div style="padding:10px 12px;border-radius:var(--ts-radius-lg);background:var(--ts-surface-secondary);border:1px solid var(--ts-border-subtle);font-size:12.5px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
              <strong>Hannah W. <span class="stars">★★★★★</span></strong>
              <span class="badge success">Auto-Replied · Rave Synced</span>
            </div>
            <div style="color:var(--ts-text-secondary)">“The smoky hummus alone is worth crossing London for — and the QR menu let my mum read everything in Arabic!”</div>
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
          <span class="badge ${isApproved ? "success" : "warning"}">${isApproved ? "Live" : "1-Tap Approval"}</span>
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

  // ==================== COMPOSER QUICK CHIPS ====================
  function renderQuickChips(s) {
    const dis = s.isBusy ? "disabled" : "";
    if (s.onboardingStep === 1) {
      return `
        <button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Saffron & Cedar — Soho, London">
          ✨ Saffron &amp; Cedar — Soho, London
        </button>
      `;
    }
    if (s.onboardingStep === 2) {
      return `
        <button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Upload existing PDF menu + link Google Maps">
          📄 Upload existing PDF menu + link Google Maps
        </button>
      `;
    }
    if (s.onboardingStep === 3) {
      return `
        <button type="button" class="prompt-chip primary-chip" ${dis} data-quick-send="Auto-reply 4–5★, ask me on 1–3★ & promos, require my sign-off on allergy/Kosher tags">
          🛡️ Auto-reply 4–5★, ask me on 1–3★ &amp; promos, require sign-off on allergy/Kosher tags
        </button>
      `;
    }

    const lamb = s.dishes.find((d) => d.id === "dish-lamb");
    const lambLabel = lamb && lamb.soldOut ? "Put Charcoal Lamb Platter back in stock" : "Mark Charcoal Lamb Platter sold out";

    return `
      <button type="button" class="prompt-chip" ${dis} data-quick-send="${esc(lambLabel)}">🔥 ${esc(lambLabel)}</button>
      <button type="button" class="prompt-chip" ${dis} data-quick-send="Show me this week's competitor pulse">📊 Show me this week's competitor pulse</button>
      <button type="button" class="prompt-chip" ${dis} data-open-angkor-modal>✨ Test Interactive Menu</button>
      <button type="button" class="prompt-chip" ${dis} data-quick-send="Publish a 10% off weekend mezze board post">📣 Publish weekend mezze post</button>
    `;
  }

  // ==================== MAIN PETRA STAGE ====================
  function renderPetraStage(s) {
    document.getElementById("workspace-name").textContent = s.restaurantDisplay;
    document.getElementById("workspace-sub").textContent = `· ${s.neighborhoodDisplay}`;

    const shortcutBtn = document.getElementById("onboarding-shortcut-btn");
    if (s.onboardingStep < 4) {
      shortcutBtn.textContent = "Skip to Onboarded State →";
      shortcutBtn.dataset.shortcutAction = "skip";
    } else {
      shortcutBtn.textContent = "↺ Restart Onboarding";
      shortcutBtn.dataset.shortcutAction = "restart";
    }

    const bgLabel = (st) => (st === "running" ? "Working…" : st === "done" ? "Ready ✓" : "Standby");
    const bgClass = (st) => (st === "running" ? "active" : st === "done" ? "done" : "");

    const stage = document.getElementById("petra-stage");
    stage.innerHTML = `
      <div class="chat-column">
        <!-- Passive Background Squad Header (NO navigation tabs) -->
        <div class="petra-header-bar">
          <div class="petra-identity">
            ${avatarHtml("petra", "lg", s.petraThinking ? "running" : "done", Boolean(s.petraThinking))}
            <div>
              <div style="font-size:14.5px;font-weight:600;color:var(--ts-text-emphasis);">Petra · Your Restaurant Squad</div>
              <div style="font-size:12px;color:var(--ts-text-secondary);">Single owner interface · Specialists report strictly through Petra</div>
            </div>
          </div>

          <div class="bg-squad-strip" aria-label="Background specialists status">
            <span class="bg-squad-label">Background:</span>
            <span class="bg-bot-pill ${bgClass(s.bgStatus.machu)}">
              ${avatarHtml("machu", "xs", s.bgStatus.machu)}
              <span>Machu · ${bgLabel(s.bgStatus.machu)}</span>
            </span>
            <span class="bg-bot-pill ${bgClass(s.bgStatus.angkor)}">
              ${avatarHtml("angkor", "xs", s.bgStatus.angkor)}
              <span>Angkor · ${bgLabel(s.bgStatus.angkor)}</span>
            </span>
            <span class="bg-bot-pill ${bgClass(s.bgStatus.greenwich)}">
              ${avatarHtml("greenwich", "xs", s.bgStatus.greenwich)}
              <span>Greenwich · ${bgLabel(s.bgStatus.greenwich)}</span>
            </span>
          </div>
        </div>

        <!-- Single Conversation Stream -->
        <div class="chat-feed" id="chat-feed">
          ${s.chatMessages
            .map((m) => {
              const isOwner = m.sender === "owner";
              let cardHtml = "";
              if (m.openui) {
                if (m.openui.type === "bg-progress") cardHtml = renderBgProgressCard(s);
                else if (m.openui.type === "machu-dossier") cardHtml = renderMachuDossierCard(s);
                else if (m.openui.type === "angkor-preview") cardHtml = renderAngkorPreviewCard(s);
                else if (m.openui.type === "greenwich-snapshot") cardHtml = renderGreenwichSnapshotCard(s);
                else if (m.openui.type === "custom-approval") cardHtml = renderCustomApprovalCard(s, m.openui.approvalId);
              }

              return `
                <div class="chat-msg ${isOwner ? "owner" : "bot"}">
                  ${isOwner ? "" : avatarHtml("petra", "", "done")}
                  <div class="chat-msg-body">
                    <div class="chat-meta">
                      <strong>${isOwner ? "You (Owner)" : "Petra"}</strong>
                      <span>${esc(m.time)}</span>
                    </div>
                    <div class="chat-bubble">${formatInline(m.text)}</div>
                    ${cardHtml}
                  </div>
                </div>
              `;
            })
            .join("")}

          ${
            s.petraThinking
              ? `
            <div class="chat-msg bot" id="petra-thinking-msg">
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

        <!-- Quick Chips + Composer -->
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
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  // ==================== ANGKOR INTERACTIVE MENU MODAL ====================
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

  function renderAngkorModalContent(s) {
    const lang = s.angkorLang;
    const langMeta = s.languages[lang];
    const isRtl = langMeta.dir === "rtl";
    const visibleDishes = filterDishes(s);
    const hiddenCount = s.dishes.length - visibleDishes.length;
    const f = s.angkorFilters;
    const anyFilter = f.halal || f.kosher || f.nutFree || f.vegan || f.groupPreset;
    const spotlightDish = s.angkorSpotlightDishId ? s.dishes.find((d) => d.id === s.angkorSpotlightDishId) : null;

    const body = document.getElementById("angkor-dialog-body");
    body.innerHTML = `
      ${
        s.livePromoBanner
          ? `
        <div class="angkor-banner">
          <div>
            <span class="badge success" style="margin-bottom:4px;">Live Promo · Approved in Petra</span>
            <div style="font-size:16px;font-weight:600;">${esc(s.livePromoBanner.headline)}</div>
            <div style="font-size:12.5px;opacity:0.85;">${esc(s.livePromoBanner.subtext)}</div>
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
          <span class="badge ${s.allergensVerified ? "success" : "warning"}">
            ${s.allergensVerified ? "✓ Allergens Verified by Owner" : "Pending Owner Sign-Off"}
          </span>
        </div>

        <div class="voice-bar ${s.angkorVoiceActive ? "speaking" : ""} ${isRtl ? "rtl-text" : ""}">
          <button type="button" class="btn btn-primary btn-sm" data-voice-demo>
            🎙️ ${s.angkorVoiceActive ? "Filtering..." : "Simulate Spoken Query"}
          </button>
          <div class="voice-wave" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <div style="flex:1;min-width:0;font-size:12px;">
            <div style="font-weight:500;color:var(--ts-text-emphasis)">${esc(langMeta.voicePrompt)}</div>
            ${s.angkorVoiceActive ? `<div style="color:var(--ts-info-surface-text);margin-top:2px;">${esc(langMeta.voiceReply)}</div>` : ""}
          </div>
        </div>

        <div class="angkor-controls-row">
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
          <span style="font-size:12px;color:var(--ts-text-secondary);">Showing <strong>${visibleDishes.length}</strong> / ${s.dishes.length}</span>
        </div>
      </div>

      ${
        spotlightDish
          ? `
        <div class="spotlight-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <span class="badge info">Visual Ingredient Spotlight</span>
              <strong style="margin-left:6px;font-size:14.5px;color:var(--ts-text-emphasis);">${esc(spotlightDish.names[lang])} · ${esc(spotlightDish.price)}</strong>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-spotlight-dish="${esc(spotlightDish.id)}">Hide Spotlight</button>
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
    `;
  }

  // ==================== DECISION 1 INSPECTOR ====================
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

  // ==================== DIALOG SYNC ====================
  function syncDialogs(s) {
    const angkorDialog = document.getElementById("angkor-dialog");
    if (s.angkorModalOpen) {
      renderAngkorModalContent(s);
      if (!angkorDialog.open) angkorDialog.showModal();
    } else if (angkorDialog.open) {
      angkorDialog.close();
    }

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

  function render(s) {
    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeBtn === s.theme);
    });
    renderPetraStage(s);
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

    if (e.target.closest("[data-open-angkor-modal]")) {
      store.openAngkorModal();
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
      const modalBody = document.getElementById("angkor-dialog-body");
      if (modalBody && store.getState().angkorSpotlightDishId) {
        modalBody.scrollTop = 0;
      }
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
    const angkorDialog = document.getElementById("angkor-dialog");
    angkorDialog.addEventListener("close", () => {
      angkorDialog.returnValue = "";
      if (store.getState().angkorModalOpen) store.closeAngkorModal();
    });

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
    render(store.getState());
  });
})();
