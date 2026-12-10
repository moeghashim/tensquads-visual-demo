// tensquads Upgraded MVP Visual Demo — UI Renderer & Controller

(function () {
  const store = window.TS_STORE;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineBold(str) {
    return esc(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderStars(count) {
    return "★".repeat(count) + "☆".repeat(5 - count);
  }

  function avatarHtml(botId, size = "") {
    const bot = store.getState().bots[botId];
    if (!bot) return "";
    return `
      <span class="squad-avatar ${size}">
        <img src="${esc(bot.avatar)}" alt="${esc(bot.name)}" />
        <span class="status-dot ${esc(bot.status)}" title="${esc(bot.statusLabel)}"></span>
      </span>
    `;
  }

  // ==================== SIDEBAR ====================
  function renderSidebar(s) {
    const pendingCount = Object.values(s.approvals).filter((a) => a.status === "pending").length;
    const escalatedCount = s.reviews.filter((r) => r.status === "escalated").length;

    const navItems = [
      {
        id: "petra",
        title: "Petra",
        sub: "Owner Chat & Approvals",
        badge: pendingCount > 0 ? `<span class="badge warning">${pendingCount}</span>` : `<span class="badge success">✓</span>`
      },
      {
        id: "machu",
        title: "Machu",
        sub: "Market Positioning",
        badge: `<span class="badge info">Pulse</span>`
      },
      {
        id: "angkor",
        title: "Angkor",
        sub: "Interactive Menu · No Cart",
        badge: s.livePromoBanner ? `<span class="badge success">Promo</span>` : `<span class="badge neutral">Live</span>`
      },
      {
        id: "greenwich",
        title: "Greenwich",
        sub: "Google Maps & Reviews",
        badge: escalatedCount > 0 ? `<span class="badge warning">${escalatedCount}</span>` : `<span class="badge success">4.7★</span>`
      }
    ];

    const loopSteps = [
      { key: "machu", text: "Machu · Rival gaps" },
      { key: "petra", text: "Petra · 1-tap approval" },
      { key: "angkor", text: "Angkor · Menu showcase" },
      { key: "greenwich", text: "Greenwich · Maps & raves" }
    ];

    const sidebarEl = document.getElementById("sidebar");
    sidebarEl.className = "sidebar" + (s.mobileNavOpen ? " mobile-open" : "");
    sidebarEl.innerHTML = `
      <div>
        <div class="nav-section-label">MVP Squad · 4 Bots</div>
        <div class="nav-list" role="navigation" aria-label="Squad views">
          ${navItems
            .map(
              (item) => `
            <button type="button" class="nav-item ${s.activeView === item.id ? "active" : ""}" data-nav="${item.id}">
              ${avatarHtml(item.id)}
              <div class="nav-item-text">
                <div class="nav-item-title">
                  <span>${esc(item.title)}</span>
                  ${item.badge}
                </div>
                <div class="nav-item-sub">${esc(item.sub)}</div>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="loop-card">
        <div class="loop-card-header">
          <span class="loop-card-title">3-Bot Compounding Loop</span>
          <span class="badge discovery">Live</span>
        </div>
        <div class="loop-steps">
          ${loopSteps
            .map(
              (step) => `
            <div class="loop-step ${s.activeLoopNodes.includes(step.key) ? "lit" : ""}">
              <span class="loop-step-dot"></span>
              <span>${esc(step.text)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="mvp-scope-note">
          <strong>Locked MVP Scope:</strong> 1 Coordinator + 3 Specialists. Kyoto &amp; menu ordering deferred to Post-MVP.
        </div>
      </div>
    `;
  }

  // ==================== VIEW 1: PETRA ====================
  function renderMachuGapOpenUI(s) {
    return `
      <div class="openui-card">
        <div class="openui-card-head">
          <div class="openui-card-head-left">
            ${avatarHtml("machu", "sm")}
            <span>Machu · Weekly Competitor Gap Snapshot</span>
          </div>
          <span class="badge discovery">OpenUI · 269 rival reviews</span>
        </div>
        <div class="openui-card-body">
          <div class="table-wrap">
            <table class="ts-table">
              <thead>
                <tr>
                  <th>Exploitable Gap</th>
                  <th>Evidence</th>
                  <th>Proposed Move</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Slow weekday lunch</strong></td>
                  <td>27 reviews across 3 Soho rivals cite 40+ min waits</td>
                  <td><span class="badge success">15-Min Express Lunch (£14.50)</span></td>
                </tr>
                <tr>
                  <td><strong>Blurry PDF allergen menus</strong></td>
                  <td>14 reviews cite missing nut/kosher clarity</td>
                  <td><span class="badge info">Angkor Visual Allergen Breakdown</span></td>
                </tr>
                <tr>
                  <td><strong>Deliveroo lunch markup</strong></td>
                  <td>Rivals average £18.90–£22.00 on Deliveroo</td>
                  <td><span class="badge discovery">Google Maps Walk-In Offer</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="openui-card-foot">
          <span style="font-size:12px;color:var(--ts-text-secondary)">Sources: Google Maps (90d) + UK Deliveroo / Uber Eats</span>
          <button type="button" class="btn btn-soft btn-sm" data-nav="machu">Open Full Dossier →</button>
        </div>
      </div>
    `;
  }

  function renderApprovalOpenUI(s, approvalId) {
    const card = s.approvals[approvalId];
    if (!card) return "";

    const isApproved = card.status === "approved";
    const isSkipped = card.status === "skipped";
    const statusBadge = isApproved
      ? `<span class="badge success">Approved &amp; Live</span>`
      : isSkipped
      ? `<span class="badge neutral">Skipped</span>`
      : `<span class="badge warning">1-Tap Approval</span>`;

    const previewText = card.replyDraft !== undefined ? card.replyDraft : card.googlePostCopy;

    return `
      <div class="openui-card approval-card ${esc(card.status)}">
        <div class="openui-card-head">
          <div class="openui-card-head-left">
            ${avatarHtml(card.sourceBot, "sm")}
            <span>${esc(card.title)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-family:var(--ts-font-mono);font-size:11px;color:var(--ts-text-tertiary)">${esc(card.taskId)}</span>
            ${statusBadge}
          </div>
        </div>
        <div class="openui-card-body">
          <div style="font-size:13px;color:var(--ts-text-secondary)">${esc(card.summary)}</div>
          <div class="approval-preview-box">
            <div style="font-size:11px;font-weight:600;color:var(--ts-text-tertiary);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:4px;">
              ${card.replyDraft !== undefined ? "Drafted Google Maps Reply" : "Live Copy (Angkor Banner + Google Post)"}
            </div>
            <div>${esc(previewText)}</div>
          </div>
          <div class="approval-targets">
            ${card.targets.map((t) => `<span class="badge neutral">→ ${esc(t)}</span>`).join("")}
            <span class="badge discovery">Decision 1 · ${(card.decisionConfidence * 100).toFixed(0)}%</span>
          </div>
        </div>
        <div class="openui-card-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              card.status === "pending"
                ? `
              <button type="button" class="btn btn-primary btn-sm" data-approve="${esc(card.id)}">✓ Approve &amp; Publish</button>
              <button type="button" class="btn btn-outline btn-sm" data-edit-approval="${esc(card.id)}">Edit Draft</button>
              <button type="button" class="btn btn-soft btn-sm" data-skip="${esc(card.id)}">Skip</button>
            `
                : isApproved
                ? `<span style="font-size:12.5px;color:var(--ts-success-surface-text);font-weight:500;">✓ Synced live across your squad</span>`
                : `<span style="font-size:12.5px;color:var(--ts-text-tertiary);">Archived in Petra memory</span>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderPetraView(s) {
    const lamb = s.dishes.find((d) => d.id === "dish-lamb");
    const lambPrompt = lamb && lamb.soldOut ? "Put the lamb platter back in stock" : "Mark the lamb platter sold out";

    return `
      <div class="chat-layout">
        <div class="page-header" style="margin-bottom:14px;">
          <div class="page-header-left">
            ${avatarHtml("petra", "lg")}
            <div>
              <h1 class="page-title">Petra · Owner Partner</h1>
              <p class="page-subtitle">Single thread for your entire squad. Nothing customer-facing goes live without your tap.</p>
            </div>
          </div>
          <span class="badge neutral">Memory &amp; Guardrails Active</span>
        </div>

        <div class="chat-feed" id="chat-feed">
          ${s.chatMessages
            .map((m) => {
              const isOwner = m.sender === "owner";
              let openuiHtml = "";
              if (m.openui) {
                if (m.openui.type === "machu-gap-card") {
                  openuiHtml = renderMachuGapOpenUI(s);
                } else if (m.openui.type === "approval") {
                  openuiHtml = renderApprovalOpenUI(s, m.openui.approvalId);
                } else if (m.openui.type === "action-receipt") {
                  openuiHtml = `
                    <div class="openui-card">
                      <div class="openui-card-head">
                        <div class="openui-card-head-left">
                          <span class="badge success">Done</span>
                          <span>${esc(m.openui.title)}</span>
                        </div>
                      </div>
                      <div class="openui-card-foot" style="background:var(--ts-surface)">
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                          ${m.openui.links
                            .map((l) => `<button type="button" class="btn btn-soft btn-sm" data-nav="${esc(l.view)}">${esc(l.label)} →</button>`)
                            .join("")}
                        </div>
                      </div>
                    </div>
                  `;
                }
              }

              return `
                <div class="chat-msg ${isOwner ? "owner" : "bot"}">
                  ${isOwner ? "" : avatarHtml("petra")}
                  <div class="chat-msg-body">
                    <div class="chat-meta">
                      <strong>${isOwner ? esc(s.restaurant.owner) : "Petra"}</strong>
                      <span>${esc(m.time)}</span>
                    </div>
                    <div class="chat-bubble">${formatInlineBold(m.text)}</div>
                    ${openuiHtml}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="chat-composer-wrap">
          <div class="quick-prompts">
            <button type="button" class="prompt-chip" data-quick-prompt="${esc(lambPrompt)}">🔥 ${esc(lambPrompt)}</button>
            <button type="button" class="prompt-chip" data-quick-prompt="Show me this week's competitor gaps">📊 Show me this week's competitor gaps</button>
            <button type="button" class="prompt-chip" data-quick-prompt="How are our Google reviews trending?">⭐ How are our Google reviews trending?</button>
            <button type="button" class="prompt-chip" data-quick-prompt="Publish a 10% off weekend mezze board post">✨ Publish a 10% off weekend mezze post</button>
          </div>
          <form class="composer-form" id="petra-composer">
            <input type="text" class="composer-input" id="petra-input" placeholder="Message Petra (e.g. Mark the lamb platter sold out, launch a special...)" autocomplete="off" />
            <button type="submit" class="btn btn-primary btn-sm">Send</button>
          </form>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 2: MACHU ====================
  function renderMachuView(s) {
    const lunchApproved = s.approvals["app-lunch-promo"].status === "approved";
    return `
      <div class="view-container">
        <div class="page-header">
          <div class="page-header-left">
            ${avatarHtml("machu", "lg")}
            <div>
              <h1 class="page-title">Machu · Market Positioning &amp; Competitor Intel</h1>
              <p class="page-subtitle">Day-1 Soho Positioning Dossier &amp; Automated Monday Market Pulse · Google Maps + Deliveroo / Uber Eats</p>
            </div>
          </div>
          <button type="button" class="btn btn-primary" data-pitch-petra>
            ${lunchApproved ? "✓ Counter-Offer Live via Petra" : "Pitch Counter-Offer in Petra →"}
          </button>
        </div>

        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">Tracked Soho Rivals</div>
            <div class="stat-value">5</div>
            <div class="stat-meta"><span class="badge neutral">Within 450m</span></div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Rival Reviews Mined (90d)</div>
            <div class="stat-value">269</div>
            <div class="stat-meta">Google Maps verified</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Top Exploitable Pain Point</div>
            <div class="stat-value">27</div>
            <div class="stat-meta"><span class="badge warning">40+ min lunch waits</span></div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">UK Delivery Enrichment</div>
            <div class="stat-value">5 / 5</div>
            <div class="stat-meta"><span class="badge info">Deliveroo · Uber Eats</span></div>
          </div>
        </div>

        <!-- Weekly Market Pulse Banner -->
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <h2 class="card-title">
              <span>⚡ Weekly Market Pulse (Monday Automated Delta)</span>
              <span class="badge discovery">Proactive Strategist</span>
            </h2>
            <span class="badge ${lunchApproved ? "success" : "warning"}">${lunchApproved ? "Approved & Live" : "Waiting in Petra"}</span>
          </div>
          <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div style="max-width:660px;">
              <div style="font-weight:600;color:var(--ts-text-emphasis);margin-bottom:4px;">
                Cedar House Soho dropped -0.2★ this month (11 new slow-lunch complaints).
              </div>
              <div style="font-size:13px;color:var(--ts-text-secondary);">
                Counter-offer drafted: <strong>15-Min Express Charcoal Lunch (£14.50)</strong> — beats rival lunch pricing by £3.40–£4.40 and directly targets Soho office walk-ins via Angkor + Greenwich.
              </div>
            </div>
            <button type="button" class="btn btn-soft" data-pitch-petra>
              ${lunchApproved ? "View Receipt in Petra" : "Review 1-Tap Card in Petra →"}
            </button>
          </div>
        </div>

        <!-- Top 5 Local Rivals -->
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <h2 class="card-title">1. Competitor Shortlist (Soho, W1F)</h2>
            <span class="badge neutral">Google Maps + Best-Effort Delivery Apps</span>
          </div>
          <div class="table-wrap">
            <table class="ts-table">
              <thead>
                <tr>
                  <th>Restaurant</th>
                  <th>Distance</th>
                  <th>Rating (90d)</th>
                  <th>Deliveroo Avg</th>
                  <th>Uber Eats Avg</th>
                  <th>Machu Signal</th>
                </tr>
              </thead>
              <tbody>
                ${s.machu.rivals
                  .map(
                    (r) => `
                  <tr class="${r.isSelf ? "highlight-row" : ""}">
                    <td><strong>${esc(r.name)}</strong> <span style="color:var(--ts-text-tertiary);font-size:12px;">${esc(r.tier)}</span></td>
                    <td>${esc(r.distance)}</td>
                    <td><strong>${r.rating.toFixed(1)}★</strong> <span style="color:var(--ts-text-secondary);font-size:12px;">(${r.reviews90d})</span></td>
                    <td>${esc(r.deliveroo)}</td>
                    <td>${esc(r.uberEats)}</td>
                    <td style="font-size:12.5px;color:var(--ts-text-secondary)">${esc(r.highlight)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Price & Menu Gap Matrix -->
        <div class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <h2 class="card-title">2. Price &amp; Menu Gap Matrix</h2>
            <span class="badge success">Evidence-Backed</span>
          </div>
          <div class="table-wrap">
            <table class="ts-table">
              <thead>
                <tr>
                  <th>Dish / Combo</th>
                  <th>Saffron &amp; Cedar</th>
                  <th>Cedar House</th>
                  <th>Al-Qasr Grill</th>
                  <th>Mezze &amp; Ember</th>
                  <th>Machu Verdict</th>
                </tr>
              </thead>
              <tbody>
                ${s.machu.priceMatrix
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${esc(row.item)}</strong></td>
                    <td><strong>${esc(row.you)}</strong></td>
                    <td>${esc(row.cedarHouse)}</td>
                    <td>${esc(row.alQasr)}</td>
                    <td>${esc(row.mezzeEmber)}</td>
                    <td><span class="badge ${esc(row.verdictTone)}">${esc(row.verdict)}</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Pain Point Map & Strength Map -->
        <div class="two-col">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">3. Competitor Pain-Point Map</h2>
              <span class="badge warning">Exact Quotes</span>
            </div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
              ${s.machu.painPoints
                .map(
                  (p) => `
                <div class="pain-item">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="color:var(--ts-text-emphasis)">${esc(p.theme)}</strong>
                    <span class="badge danger">${esc(p.count)}</span>
                  </div>
                  <div style="font-size:12px;color:var(--ts-text-tertiary)">Rivals: ${esc(p.rivals)}</div>
                  <div class="pain-quote">${esc(p.quote)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">4. Competitor Strength Map</h2>
              <span class="badge info">Benchmark</span>
            </div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
              ${s.machu.strengths
                .map(
                  (st) => `
                <div class="pain-item">
                  <strong style="color:var(--ts-text-emphasis)">${esc(st.rival)}</strong>
                  <div style="font-size:13px;color:var(--ts-text-secondary)">${esc(st.praise)}</div>
                </div>
              `
                )
                .join("")}
              <div style="font-size:12px;color:var(--ts-text-tertiary);padding-top:4px;">
                Guardrail: Machu never contacts the owner directly or publishes changes — every recommendation routes through Petra.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 3: ANGKOR ====================
  function filterDishes(s) {
    const f = s.angkorFilters;
    return s.dishes.filter((d) => {
      if (f.halal && !d.tags.includes("halal")) return false;
      if (f.kosher && !d.kosherFriendly) return false;
      if (f.nutFree && !d.tags.includes("nut-free")) return false;
      if (f.vegan && !d.tags.includes("vegan")) return false;
      if (f.groupPreset) {
        // "3 adults + 1 kid, 1 Kosher" -> show dishes that are kosher-friendly (safe for the whole table / kosher guest) OR kid-friendly kosher
        if (!d.kosherFriendly) return false;
      }
      return true;
    });
  }

  function renderAngkorView(s) {
    const lang = s.angkorLang;
    const langMeta = s.languages[lang];
    const isRtl = langMeta.dir === "rtl";
    const visibleDishes = filterDishes(s);
    const hiddenCount = s.dishes.length - visibleDishes.length;
    const f = s.angkorFilters;
    const anyFilter = f.halal || f.kosher || f.nutFree || f.vegan || f.groupPreset;

    return `
      <div class="view-container">
        <div class="page-header">
          <div class="page-header-left">
            ${avatarHtml("angkor", "lg")}
            <div>
              <h1 class="page-title">Angkor · Futuristic Interactive Menu</h1>
              <p class="page-subtitle">Live storefront preview for <strong>${esc(s.restaurant.menuUrl)}</strong> · Showcase &amp; Discovery Only (No Ordering / No Cart in MVP)</p>
            </div>
          </div>
          <span class="badge neutral">Pure Showcase · No Checkout</span>
        </div>

        ${
          s.livePromoBanner
            ? `
          <div class="angkor-banner">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                <span class="badge success">Live Promo · Synced from Petra</span>
                <span style="font-size:11.5px;opacity:0.75;">Published at ${esc(s.livePromoBanner.launchedAt)}</span>
              </div>
              <div style="font-size:17px;font-weight:600;">${esc(s.livePromoBanner.headline)}</div>
              <div style="font-size:13px;opacity:0.85;margin-top:2px;">${esc(s.livePromoBanner.subtext)}</div>
            </div>
            <span class="badge caution">Ask Your Server</span>
          </div>
        `
            : `
          <div class="card" style="margin-bottom:16px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <span style="font-size:13px;color:var(--ts-text-secondary);">💡 <strong>Tip:</strong> Approve Machu's <em>15-Min Express Charcoal Lunch</em> card in Petra to see a live promo banner appear here automatically.</span>
            <button type="button" class="btn btn-soft btn-sm" data-nav="petra">Go to Petra →</button>
          </div>
        `
        }

        <!-- Controls: Language + Voice + Smart Dietary & Group Filters -->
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
            <span style="font-size:12px;color:var(--ts-text-tertiary);">${esc(langMeta.showcaseNote)}</span>
          </div>

          <!-- Simulated Voice Prompt Bar -->
          <div class="voice-bar ${s.angkorVoiceActive ? "speaking" : ""} ${isRtl ? "rtl-text" : ""}">
            <button type="button" class="btn btn-primary btn-sm" data-voice-demo>
              🎙️ ${s.angkorVoiceActive ? "Listening & Filtering..." : "Simulate Spoken Query"}
            </button>
            <div class="voice-wave" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </div>
            <div style="flex:1;min-width:0;font-size:12.5px;">
              <div style="font-weight:500;color:var(--ts-text-emphasis)">${esc(langMeta.voicePrompt)}</div>
              ${s.angkorVoiceActive ? `<div style="color:var(--ts-info-surface-text);margin-top:2px;">${esc(langMeta.voiceReply)}</div>` : ""}
            </div>
          </div>

          <!-- Smart Dietary, Religious & Group Filters -->
          <div class="angkor-controls-row">
            <div class="filter-pills">
              <button type="button" class="filter-pill group-preset ${f.groupPreset ? "active" : ""}" data-filter="groupPreset">
                👨‍👩‍👧‍👦 Preset: 3 adults + 1 kid, 1 Kosher
              </button>
              <button type="button" class="filter-pill ${f.halal ? "active" : ""}" data-filter="halal">Halal</button>
              <button type="button" class="filter-pill ${f.kosher ? "active" : ""}" data-filter="kosher">Kosher-Friendly</button>
              <button type="button" class="filter-pill ${f.nutFree ? "active" : ""}" data-filter="nutFree">Nut-Free</button>
              <button type="button" class="filter-pill ${f.vegan ? "active" : ""}" data-filter="vegan">Vegan</button>
              ${anyFilter ? `<button type="button" class="btn btn-soft btn-sm" data-clear-filters>Reset (${hiddenCount} hidden)</button>` : ""}
            </div>
            <span style="font-size:12px;color:var(--ts-text-secondary);">Showing <strong>${visibleDishes.length}</strong> of ${s.dishes.length} dishes</span>
          </div>
        </div>

        <!-- Dish Grid -->
        <div class="menu-grid ${isRtl ? "rtl-text" : ""}">
          ${visibleDishes
            .map((d) => {
              const allergens = d.ingredients.filter((i) => i.allergen).map((i) => i.allergenLabel);
              return `
              <article class="dish-card ${d.soldOut ? "sold-out" : ""}" data-open-dish="${esc(d.id)}" tabindex="0" role="button" aria-label="Inspect ${esc(d.names[lang])}">
                <div class="dish-media" style="background:${d.fallbackGrad}">
                  <img src="${esc(d.image)}" alt="${esc(d.names[lang])}" loading="lazy" onerror="this.style.display='none'" />
                  <div class="dish-media-badges">
                    <div style="display:flex;gap:5px;flex-wrap:wrap;">
                      <span class="badge neutral" style="background:rgba(13,13,13,0.75);color:#fff;">${esc(d.category)}</span>
                      ${d.soldOut ? `<span class="badge danger" style="background:#e02e2a;color:#fff;">Sold Out · Synced via Petra</span>` : ""}
                      ${f.groupPreset && d.kidFriendly ? `<span class="badge discovery" style="background:#8046d9;color:#fff;">Kid-Friendly ✓</span>` : ""}
                    </div>
                    <span class="dish-price-pill">${esc(d.price)}</span>
                  </div>
                </div>
                <div class="dish-body">
                  <h3 class="dish-title">${esc(d.names[lang])}</h3>
                  <p class="dish-desc">${esc(d.descs[lang])}</p>
                  <div class="dish-tags">
                    ${d.kosherFriendly ? `<span class="badge success">Kosher-Style</span>` : `<span class="badge neutral">Meat + Dairy</span>`}
                    ${d.tags.includes("vegan") ? `<span class="badge success">Vegan</span>` : ""}
                    ${d.tags.includes("nut-free") ? `<span class="badge info">Nut-Free</span>` : ""}
                    ${allergens.length ? `<span class="badge warning">Allergens: ${esc(allergens.join(", "))}</span>` : `<span class="badge success">Top-Allergen Free</span>`}
                  </div>
                  <div class="dish-rave-box">
                    <div class="dish-rave-head">
                      <span>⭐ Read Rave · from Greenwich</span>
                      <span>${esc(d.rave.author)}</span>
                    </div>
                    <div>${esc(d.rave.quote)}</div>
                  </div>
                  <div style="font-size:12px;font-weight:500;color:var(--ts-link);margin-top:4px;">
                    Tap for Visual Ingredient &amp; Allergen Breakdown →
                  </div>
                </div>
              </article>
            `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  // ==================== VIEW 4: GREENWICH ====================
  function renderGreenwichView(s) {
    const escalated = s.reviews.filter((r) => r.status === "escalated").length;
    const autoReplied = s.reviews.filter((r) => r.status === "auto_replied").length;
    const syncedRaves = s.reviews.filter((r) => r.raveSynced).length;

    return `
      <div class="view-container">
        <div class="page-header">
          <div class="page-header-left">
            ${avatarHtml("greenwich", "lg")}
            <div>
              <h1 class="page-title">Greenwich · Google Maps &amp; Review Conversion</h1>
              <p class="page-subtitle">Brand-voice 4–5★ auto-replies, 1–3★ Petra escalations, active Google Business Profile &amp; dish rave mining.</p>
            </div>
          </div>
          <span class="badge success">4.7 ★ · 214 Reviews (+0.2 in 60d)</span>
        </div>

        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">Auto-Replied (4–5★)</div>
            <div class="stat-value">${autoReplied}</div>
            <div class="stat-meta"><span class="badge success">Brand voice active</span></div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Escalated to Petra (1–3★)</div>
            <div class="stat-value">${escalated}</div>
            <div class="stat-meta">${escalated > 0 ? `<span class="badge warning">Awaiting 1-tap</span>` : `<span class="badge success">Resolved</span>`}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Dish Raves → Angkor</div>
            <div class="stat-value">${syncedRaves}</div>
            <div class="stat-meta"><span class="badge info">Live on menu cards</span></div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Active Google Posts</div>
            <div class="stat-value">${s.googlePosts.length}</div>
            <div class="stat-meta">Synced with Machu plays</div>
          </div>
        </div>

        <div class="two-col" style="grid-template-columns: 1.35fr 0.9fr; align-items:start;">
          <!-- Review Feed -->
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ts-text-emphasis);margin-bottom:10px;">Live Google Maps Review Feed</div>
            <div class="review-list">
              ${s.reviews
                .map((rev) => {
                  const isEscalated = rev.status === "escalated";
                  const statusBadge = isEscalated
                    ? `<span class="badge warning">Escalated to Petra</span>`
                    : rev.status === "replied_approved"
                    ? `<span class="badge success">Replied · Owner Approved</span>`
                    : `<span class="badge success">Auto-Replied · Brand Voice</span>`;

                  return `
                  <article class="review-card ${isEscalated ? "escalated" : ""}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <strong style="color:var(--ts-text-emphasis)">${esc(rev.author)}</strong>
                        <span class="stars" aria-label="${rev.stars} out of 5 stars">${renderStars(rev.stars)}</span>
                        <span style="font-size:12px;color:var(--ts-text-tertiary)">${esc(rev.time)}</span>
                      </div>
                      ${statusBadge}
                    </div>
                    <div style="font-size:13.5px;line-height:20px;">${esc(rev.text)}</div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <span class="badge neutral">Dish: ${esc(rev.dishMention)}</span>
                      ${rev.raveSynced ? `<span class="badge caution">⭐ Rave Synced to Angkor</span>` : ""}
                    </div>
                    ${
                      rev.reply
                        ? `
                      <div class="review-reply-box">
                        <div style="font-size:11px;font-weight:600;color:var(--ts-success-surface-text);margin-bottom:3px;">Saffron &amp; Cedar Reply</div>
                        <div>${esc(rev.reply)}</div>
                      </div>
                    `
                        : `
                      <div class="review-reply-box pending" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                        <span><strong>Guardrail Hold:</strong> 1–3★ review draft is waiting for your 1-tap approval in Petra.</span>
                        <button type="button" class="btn btn-primary btn-sm" data-nav="petra">Approve in Petra →</button>
                      </div>
                    `
                    }
                    <div style="font-size:11.5px;color:var(--ts-text-tertiary);font-family:var(--ts-font-mono);">${esc(rev.decisionNote)}</div>
                  </article>
                `;
                })
                .join("")}
            </div>
          </div>

          <!-- Google Business Profile Card -->
          <div class="gbp-card">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <strong style="font-size:14.5px;color:var(--ts-text-emphasis)">Google Business Profile</strong>
              <span class="badge success">Verified · Synced</span>
            </div>
            <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
              <div><strong>${esc(s.restaurant.name)}</strong> · ${esc(s.restaurant.cuisine)}</div>
              <div style="color:var(--ts-text-secondary)">📍 ${esc(s.restaurant.location)}</div>
              <div style="color:var(--ts-text-secondary)">🕒 ${esc(s.restaurant.hours)}</div>
              <div style="color:var(--ts-text-secondary)">📞 ${esc(s.restaurant.phone)}</div>
              <div>
                🔗 Live Menu:
                <button type="button" class="btn btn-soft btn-sm" data-nav="angkor" style="margin-left:4px;">${esc(s.restaurant.menuUrl)} →</button>
              </div>
            </div>

            <div style="border-top:1px solid var(--ts-border-subtle);padding-top:12px;">
              <div style="font-size:12px;font-weight:600;color:var(--ts-text-secondary);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">
                Google Maps Posts &amp; Offers
              </div>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${s.googlePosts
                  .map(
                    (p) => `
                  <div style="padding:11px;border-radius:var(--ts-radius-lg);background:var(--ts-surface-secondary);border:1px solid var(--ts-border-subtle);">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                      <strong style="font-size:13px;color:var(--ts-text-emphasis)">${esc(p.title)}</strong>
                      <span class="badge success">${esc(p.status)}</span>
                    </div>
                    <div style="font-size:12.5px;color:var(--ts-text-secondary);line-height:18px;">${esc(p.body)}</div>
                    <div style="font-size:11px;color:var(--ts-text-tertiary);margin-top:6px;">${esc(p.date)} · ${p.views} views</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== DECISION 1 INSPECTOR ====================
  function renderInspector(s) {
    const drawer = document.getElementById("inspector-drawer");
    drawer.className = "inspector-drawer" + (s.inspectorOpen ? " open" : "");

    const toggleBtn = document.getElementById("d1-toggle");
    toggleBtn.setAttribute("aria-pressed", String(s.inspectorOpen));

    const latestLatency = s.decisionLogs[0] ? s.decisionLogs[0].latencyMs : 192;
    const latencyTag = document.getElementById("d1-latency-tag");
    if (latencyTag) latencyTag.textContent = `${latestLatency}ms · 0 tok`;

    if (!s.inspectorOpen) return;

    const listEl = document.getElementById("inspector-body");
    listEl.innerHTML = `
      <div style="padding:10px 12px;border-radius:var(--ts-radius-lg);background:var(--ts-discovery-surface);color:var(--ts-discovery-surface-text);font-size:12px;line-height:17px;">
        <strong>gemini-decision-1 (System-1)</strong><br/>
        Structured classification &amp; guardrails in ~180–240ms with <strong>0 output tokens</strong> and calibrated probabilities. Trigger any action to watch live calls stream here.
      </div>
      ${s.decisionLogs
        .map(
          (ev) => `
        <div class="d1-event">
          <div class="d1-event-top">
            <span class="badge discovery">${esc(ev.bot)}</span>
            <span class="d1-metrics">${ev.latencyMs}ms · ${ev.outputTokens} out tok · ${esc(ev.time)}</span>
          </div>
          <div style="font-size:12.5px;font-weight:600;color:var(--ts-text-emphasis)">${esc(ev.task)}</div>
          <div style="display:flex;flex-direction:column;gap:5px;margin-top:2px;">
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
        </div>
      `
        )
        .join("")}
    `;
  }

  // ==================== DIALOGS (Native <dialog> per Modern Web Guidance) ====================
  function syncDialogs(s) {
    // 1. Dish Ingredient & Allergen Breakdown Modal
    const dishDialog = document.getElementById("dish-dialog");
    if (s.selectedDishId) {
      const dish = s.dishes.find((d) => d.id === s.selectedDishId);
      if (dish) {
        const lang = s.angkorLang;
        const allergens = dish.ingredients.filter((i) => i.allergen);
        document.getElementById("dish-dialog-title").textContent = `${dish.names[lang]} · ${dish.price}`;
        document.getElementById("dish-dialog-body").innerHTML = `
          <div style="font-size:13.5px;color:var(--ts-text-secondary);line-height:20px;">${esc(dish.descs[lang])}</div>
          <div>
            <div style="font-size:12px;font-weight:600;color:var(--ts-text-secondary);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">
              Visual Ingredient &amp; Allergen Breakdown
            </div>
            <div class="ingredient-grid">
              ${dish.ingredients
                .map(
                  (ing) => `
                <div class="ingredient-tile ${ing.allergen ? "allergen" : ""}">
                  <span class="ingredient-emoji" aria-hidden="true">${ing.emoji}</span>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:var(--ts-text-emphasis)">${esc(ing.name)}</div>
                    <div style="font-size:11.5px;color:var(--ts-text-secondary)">${esc(ing.note)}</div>
                    ${ing.allergen ? `<span class="badge danger" style="margin-top:4px;height:18px;font-size:10.5px;">Allergen: ${esc(ing.allergenLabel)}</span>` : ""}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="dish-rave-box" style="margin-top:0;">
            <div class="dish-rave-head">
              <span>⭐ Diner Rave · Synced from Greenwich</span>
              <span>${esc(dish.rave.author)} · ${esc(dish.rave.source)}</span>
            </div>
            <div>${esc(dish.rave.quote)}</div>
          </div>
          <div style="padding:10px 12px;border-radius:var(--ts-radius-md);background:var(--ts-surface-secondary);border:1px solid var(--ts-border-subtle);font-size:12px;color:var(--ts-text-secondary);">
            <strong>Safety Guardrail:</strong> Dietary &amp; allergen tags were verified by Layla Haddad before publishing. Please confirm severe allergies with your server before ordering.
            ${allergens.length === 0 ? " (No top-14 allergens detected in recipe.)" : ""}
          </div>
        `;
        if (!dishDialog.open) dishDialog.showModal();
      }
    } else if (dishDialog.open) {
      dishDialog.close();
    }

    // 2. Edit Approval Draft Modal
    const editDialog = document.getElementById("edit-dialog");
    if (s.editingApprovalId) {
      const card = s.approvals[s.editingApprovalId];
      if (card) {
        document.getElementById("edit-dialog-title").textContent = `Edit Draft · ${card.title}`;
        const textarea = document.getElementById("edit-draft-textarea");
        textarea.value = card.replyDraft !== undefined ? card.replyDraft : card.googlePostCopy;
        if (!editDialog.open) editDialog.showModal();
      }
    } else if (editDialog.open) {
      editDialog.close();
    }
  }

  // ==================== TOASTS ====================
  function renderToasts(s) {
    const stack = document.getElementById("toast-stack");
    stack.innerHTML = s.toasts.map((t) => `<div class="toast" role="status">${esc(t.message)}</div>`).join("");
  }

  // ==================== MASTER RENDER ====================
  function render(s) {
    renderSidebar(s);
    renderInspector(s);
    renderToasts(s);

    // Theme buttons
    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeBtn === s.theme);
    });

    const viewport = document.getElementById("main-viewport");
    const prevView = viewport.dataset.renderedView;
    viewport.dataset.renderedView = s.activeView;

    if (s.activeView === "petra") {
      viewport.innerHTML = renderPetraView(s);
      const feed = document.getElementById("chat-feed");
      if (feed) {
        feed.scrollTop = feed.scrollHeight;
      }
    } else if (s.activeView === "machu") {
      viewport.innerHTML = renderMachuView(s);
      if (prevView !== "machu") viewport.scrollTop = 0;
    } else if (s.activeView === "angkor") {
      viewport.innerHTML = renderAngkorView(s);
      if (prevView !== "angkor") viewport.scrollTop = 0;
    } else if (s.activeView === "greenwich") {
      viewport.innerHTML = renderGreenwichView(s);
      if (prevView !== "greenwich") viewport.scrollTop = 0;
    }

    syncDialogs(s);
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      store.setView(navBtn.dataset.nav);
      return;
    }

    const themeBtn = e.target.closest("[data-theme-btn]");
    if (themeBtn) {
      store.setTheme(themeBtn.dataset.themeBtn);
      return;
    }

    if (e.target.closest("#d1-toggle") || e.target.closest("#inspector-close")) {
      store.toggleInspector();
      return;
    }

    if (e.target.closest("#mobile-menu-btn")) {
      store.toggleMobileNav();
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

    const pitchBtn = e.target.closest("[data-pitch-petra]");
    if (pitchBtn) {
      store.pitchCounterOfferToPetra();
      return;
    }

    const quickBtn = e.target.closest("[data-quick-prompt]");
    if (quickBtn) {
      store.sendOwnerPrompt(quickBtn.dataset.quickPrompt);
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

    const dishCard = e.target.closest("[data-open-dish]");
    if (dishCard) {
      store.openDishModal(dishCard.dataset.openDish);
      return;
    }
  });

  // Keyboard support for dish cards
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open-dish]")) {
      e.preventDefault();
      store.openDishModal(e.target.dataset.openDish);
    }
  });

  // Petra composer submit
  document.addEventListener("submit", (e) => {
    if (e.target.id === "petra-composer") {
      e.preventDefault();
      const input = document.getElementById("petra-input");
      if (input && input.value.trim()) {
        store.sendOwnerPrompt(input.value);
        input.value = "";
      }
    }
  });

  // Native dialog close listeners (reset state cleanly)
  document.addEventListener("DOMContentLoaded", () => {
    const dishDialog = document.getElementById("dish-dialog");
    dishDialog.addEventListener("close", () => {
      dishDialog.returnValue = "";
      if (store.getState().selectedDishId) {
        store.closeDishModal();
      }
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
