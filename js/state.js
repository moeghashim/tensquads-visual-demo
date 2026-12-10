// Reactive Client-Side State Store — Petra-Only Single-Interface Demo
// Includes realistic multi-agent choreography, Petra thinking indicators, and clean timer lifecycle.

(function () {
  const listeners = new Set();
  const activeTimers = new Set();

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTime() {
    return new Date().toTimeString().slice(0, 5);
  }

  function nowClock() {
    return new Date().toTimeString().slice(0, 8);
  }

  function schedule(fn, delayMs) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      fn();
    }, delayMs);
    activeTimers.add(id);
    return id;
  }

  function clearAllTimers() {
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers.clear();
  }

  function buildFreshState(skipOnboarding = false) {
    const base = deepClone(window.TS_INITIAL_DATA);
    const s = {
      ...base,
      theme: "light",
      inspectorOpen: false,
      splitOpen: skipOnboarding,
      activeCanvasTab: skipOnboarding ? "machu" : "radar", // radar | machu | angkor | greenwich
      mobilePane: "chat", // chat | canvas
      isBusy: false,
      petraThinking: null, // { label: string } | null
      // Onboarding stage: 1 = Q1 Restaurant, 2 = Q2 Menu+Maps, 3 = Q3 Guardrails, 4 = Onboarded
      onboardingStep: skipOnboarding ? 4 : 1,
      restaurantDisplay: skipOnboarding ? "Saffron & Cedar" : "New Restaurant",
      neighborhoodDisplay: skipOnboarding ? "Soho, London" : "Onboarding with Petra",
      guardrailsText: skipOnboarding
        ? "Auto-reply 4–5★, ask me on 1–3★ & promos, require my sign-off on allergy/Kosher tags"
        : "",
      // Live background specialist statuses + animated progress captions
      bgStatus: {
        machu: skipOnboarding ? "done" : "idle",
        angkor: skipOnboarding ? "done" : "idle",
        greenwich: skipOnboarding ? "done" : "idle"
      },
      squadTasks: {
        decisionChecks: skipOnboarding ? 14 : 0,
        crossAgentLit: skipOnboarding,
        machu: {
          status: skipOnboarding ? "done" : "idle",
          badge: skipOnboarding ? "Ready ✓" : "Standby",
          chips: skipOnboarding
            ? ["5 Soho rivals mapped", "Deliveroo avg £19.40", "9 slow-lunch complaints", "£12 Express Lunch play"]
            : []
        },
        angkor: {
          status: skipOnboarding ? "done" : "idle",
          badge: skipOnboarding ? "Ready ✓" : "Standby",
          chips: skipOnboarding
            ? ["7 dishes parsed", "Visual ingredients built", "Kosher/Halal/allergy tagged", "EN · AR · ES · FR voice ready"]
            : []
        },
        greenwich: {
          status: skipOnboarding ? "done" : "idle",
          badge: skipOnboarding ? "Ready ✓" : "Standby",
          chips: skipOnboarding
            ? ["4.6★ Profile synced", "5★ auto-replies drafted", "2★ lunch-wait flagged", "4 dish raves → Angkor"]
            : []
        }
      },
      allergensVerified: false,
      machuExpanded: false,
      // Angkor modal & interactive controls
      angkorModalOpen: false,
      angkorLang: "en",
      angkorVoiceActive: false,
      angkorEvaluating: false,
      angkorEvalText: "",
      angkorSpotlightDishId: null,
      angkorFilters: {
        halal: false,
        kosher: false,
        nutFree: false,
        vegan: false,
        groupPreset: false
      },
      editingApprovalId: null,
      toasts: []
    };

    if (skipOnboarding) {
      s.chatMessages = buildOnboardedTranscript(s);
    } else {
      s.chatMessages = [
        {
          id: "ob-q1",
          sender: "petra",
          time: nowTime(),
          text: "Hi! I'm **Petra**, your single point of contact for your AI restaurant squad (**Machu**, **Angkor**, and **Greenwich** run quietly in the background and deliver everything right here).\n\nLet's get your squad set up in 60 seconds. **What's your restaurant name and neighborhood?**"
        }
      ];
      s.decisionLogs = [
        {
          id: "d1-init",
          time: nowClock(),
          bot: "Petra",
          task: "Session Init · Onboarding State Check",
          latencyMs: 174,
          outputTokens: 0,
          chosen: "START_ONBOARDING_Q1",
          scores: [
            { label: "START_ONBOARDING_Q1", prob: 0.99 },
            { label: "RESUME_WORKSPACE", prob: 0.01 }
          ]
        }
      ];
    }

    return s;
  }

  function buildOnboardedTranscript(s) {
    return [
      {
        id: "ob-skip-intro",
        sender: "petra",
        time: "09:10",
        text: `Welcome back! Your squad is live for **${s.restaurantDisplay} (${s.neighborhoodDisplay})** with your rules active: *${s.guardrailsText}*. Tap any deliverable below to focus it in your Live Squad Canvas:`
      },
      {
        id: "card-machu-msg",
        sender: "petra",
        time: "09:11",
        text: "**Machu** benchmarked 5 Soho rivals across Google Maps & Deliveroo/Uber Eats and drafted a £12 Express Lunch counter-offer:",
        handoff: { tab: "machu", bot: "machu", label: "📊 Machu's Dossier & £12 Lunch Play ready · Focus →" }
      },
      {
        id: "card-angkor-msg",
        sender: "petra",
        time: "09:12",
        text: "**Angkor** built your multi-language interactive menu showcase *(no ordering in MVP)* — ready for your Allergy/Kosher sign-off:",
        handoff: { tab: "angkor", bot: "angkor", label: "🍽️ Angkor's Interactive Menu ready · Focus →" }
      },
      {
        id: "card-greenwich-msg",
        sender: "petra",
        time: "09:13",
        text: "**Greenwich** auto-replied to your 5★ reviews, synced dish raves to Angkor, and escalated one 2★ review for your approval:",
        handoff: { tab: "greenwich", bot: "greenwich", label: "⭐ Greenwich's Reviews & 2★ Escalation · Focus →" }
      }
    ];
  }

  let state = buildFreshState(false);

  function emit(hint = "full") {
    listeners.forEach((fn) => fn(state, hint));
  }

  function addToast(message) {
    const id = "t-" + Date.now() + Math.random().toString(36).slice(2, 6);
    state.toasts.push({ id, message });
    emit();
    schedule(() => {
      state.toasts = state.toasts.filter((t) => t.id !== id);
      emit();
    }, 3200);
  }

  function logDecision({ bot, task, chosen, scores, latencyMs }) {
    const ms = latencyMs || Math.floor(176 + Math.random() * 58);
    state.decisionLogs.unshift({
      id: "d1-" + Date.now() + Math.random().toString(36).slice(2, 5),
      time: nowClock(),
      bot,
      task,
      latencyMs: ms,
      outputTokens: 0,
      chosen,
      scores
    });
    if (state.decisionLogs.length > 25) state.decisionLogs.pop();
  }

  function finalizeAllBackgroundTasks() {
    state.bgStatus = { machu: "done", angkor: "done", greenwich: "done" };
    state.squadTasks = {
      decisionChecks: 14,
      crossAgentLit: true,
      machu: {
        status: "done",
        badge: "Ready ✓",
        chips: ["5 Soho rivals mapped", "Deliveroo avg £19.40", "9 slow-lunch complaints", "£12 Express Lunch play"]
      },
      angkor: {
        status: "done",
        badge: "Ready ✓",
        chips: ["7 dishes parsed", "Visual ingredients built", "Kosher/Halal/allergy tagged", "EN · AR · ES · FR voice ready"]
      },
      greenwich: {
        status: "done",
        badge: "Ready ✓",
        chips: ["4.6★ Profile synced", "5★ auto-replies drafted", "2★ lunch-wait flagged", "4 dish raves → Angkor"]
      }
    };
  }

  function runSquadDispatchChoreography() {
    state.bgStatus = { machu: "running", angkor: "running", greenwich: "running" };
    state.squadTasks = {
      decisionChecks: 3,
      crossAgentLit: false,
      machu: { status: "running", badge: "Scanning…", chips: ["5 Soho rivals mapped"] },
      angkor: { status: "running", badge: "Building…", chips: ["7 dishes parsed"] },
      greenwich: { status: "running", badge: "Syncing…", chips: ["4.6★ Profile synced"] }
    };
    emit("full");

    // Wave 2 (~700ms)
    schedule(() => {
      if (state.squadTasks.machu.status === "done") return;
      state.squadTasks.decisionChecks = 6;
      state.squadTasks.machu.chips.push("Deliveroo avg £19.40");
      emit("mission-tick");
    }, 650);

    schedule(() => {
      if (state.squadTasks.angkor.status === "done") return;
      state.squadTasks.decisionChecks = 8;
      state.squadTasks.angkor.chips.push("Visual ingredients built");
      emit("mission-tick");
    }, 950);

    schedule(() => {
      if (state.squadTasks.greenwich.status === "done") return;
      state.squadTasks.decisionChecks = 10;
      state.squadTasks.greenwich.chips.push("5★ auto-replies drafted");
      emit("mission-tick");
    }, 1250);

    // Wave 3 (~1600-2100ms)
    schedule(() => {
      if (state.squadTasks.machu.status === "done") return;
      state.squadTasks.decisionChecks = 11;
      state.squadTasks.machu.chips.push("9 slow-lunch complaints");
      emit("mission-tick");
    }, 1600);

    schedule(() => {
      if (state.squadTasks.angkor.status === "done") return;
      state.squadTasks.decisionChecks = 12;
      state.squadTasks.angkor.chips.push("Kosher/Halal/allergy tagged");
      emit("mission-tick");
    }, 1900);

    schedule(() => {
      if (state.squadTasks.greenwich.status === "done") return;
      state.squadTasks.decisionChecks = 13;
      state.squadTasks.greenwich.chips.push("2★ lunch-wait flagged");
      emit("mission-tick");
    }, 2200);

    // Completion wave (~2500-3400ms)
    schedule(() => {
      if (state.squadTasks.machu.status === "done") return;
      state.squadTasks.machu.chips.push("£12 Express Lunch play");
      state.squadTasks.machu.status = "done";
      state.squadTasks.machu.badge = "Ready ✓";
      state.bgStatus.machu = "done";
      logDecision({
        bot: "Machu",
        task: "Rival Review Mining · 5 Soho Competitors",
        chosen: "PROPOSE_12_EXPRESS_LUNCH",
        scores: [
          { label: "PROPOSE_12_EXPRESS_LUNCH", prob: 0.96 },
          { label: "MONITOR_ONLY", prob: 0.04 }
        ],
        latencyMs: 218
      });
      emit("mission-tick");
    }, 2550);

    schedule(() => {
      if (state.squadTasks.angkor.status === "done") return;
      state.squadTasks.angkor.chips.push("EN · AR · ES · FR voice ready");
      state.squadTasks.angkor.status = "done";
      state.squadTasks.angkor.badge = "Ready ✓";
      state.bgStatus.angkor = "done";
      logDecision({
        bot: "Angkor",
        task: "PDF Extraction · Allergen & Kosher Tagging",
        chosen: "REQUIRE_OWNER_TAG_VERIFY",
        scores: [
          { label: "REQUIRE_OWNER_TAG_VERIFY", prob: 0.99 },
          { label: "AUTO_PUBLISH", prob: 0.01 }
        ],
        latencyMs: 194
      });
      emit("mission-tick");
    }, 2950);

    schedule(() => {
      if (state.squadTasks.greenwich.status === "done") return;
      state.squadTasks.decisionChecks = 14;
      state.squadTasks.crossAgentLit = true;
      state.squadTasks.greenwich.chips.push("4 dish raves → Angkor");
      state.squadTasks.greenwich.status = "done";
      state.squadTasks.greenwich.badge = "Ready ✓";
      state.bgStatus.greenwich = "done";
      logDecision({
        bot: "Greenwich",
        task: "Review Triage · Marcus T. (2★) + Dish Raves",
        chosen: "ESCALATE_AND_SYNC_RAVES",
        scores: [
          { label: "ESCALATE_AND_SYNC_RAVES", prob: 0.96 },
          { label: "AUTO_REPLY_SAFE", prob: 0.04 }
        ],
        latencyMs: 186
      });
      emit("mission-tick");
    }, 3400);
  }

  function deliverSquadCardsStaggered() {
    state.isBusy = true;
    finalizeAllBackgroundTasks();
    state.petraThinking = { label: "Petra · Compiling guardrail rules via Decision 1 (188ms)..." };
    emit();

    // Card 1: Machu (~700ms)
    schedule(() => {
      logDecision({
        bot: "Petra",
        task: "Guardrail Policy Compiled · 3 Specialists Ready",
        chosen: "DELIVER_DAY1_SQUAD_BUNDLE",
        scores: [
          { label: "DELIVER_DAY1_SQUAD_BUNDLE", prob: 0.99 },
          { label: "WAIT_FOR_RETRY", prob: 0.01 }
        ],
        latencyMs: 188
      });
      state.activeCanvasTab = "machu";
      state.chatMessages.push({
        id: "deliv-1-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: `Rules locked in. **Machu's** Day-1 Soho positioning dossier and £12 Express Lunch counter-offer are open on your Live Squad Canvas:`,
        handoff: { tab: "machu", bot: "machu", label: "📊 Machu's Dossier & Counter-Offer · Focus →" }
      });
      state.petraThinking = { label: "Petra · Receiving Angkor's interactive menu..." };
      emit("full");
    }, 700);

    // Card 2: Angkor (~1500ms)
    schedule(() => {
      state.chatMessages.push({
        id: "deliv-2-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: "**Angkor** finished your interactive menu showcase *(EN/AR/ES/FR · no ordering in MVP)* — ready for your Allergy/Kosher sign-off:",
        handoff: { tab: "angkor", bot: "angkor", label: "🍽️ Angkor's Interactive Menu · Focus →" }
      });
      state.petraThinking = { label: "Petra · Receiving Greenwich's Google Maps snapshot..." };
      emit("full");
    }, 1500);

    // Card 3: Greenwich (~2300ms)
    schedule(() => {
      state.onboardingStep = 4;
      state.chatMessages.push({
        id: "deliv-3-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: "**Greenwich** synced your Google Maps profile, auto-replied to 5★ diners, and flagged one 2★ review per your guardrail:",
        handoff: { tab: "greenwich", bot: "greenwich", label: "⭐ Greenwich's Reviews & 2★ Escalation · Focus →" }
      });
      state.petraThinking = null;
      state.isBusy = false;
      addToast("Squad onboarding complete — explore your Live Squad Canvas");
      emit("full");
    }, 2300);
  }

  const actions = {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    getState() {
      return state;
    },

    setTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      emit();
    },

    toggleInspector() {
      state.inspectorOpen = !state.inspectorOpen;
      emit();
    },

    skipToOnboarded() {
      clearAllTimers();
      const prevTheme = state.theme;
      const prevInspector = state.inspectorOpen;
      state = buildFreshState(true);
      state.theme = prevTheme;
      state.inspectorOpen = prevInspector;
      addToast("Jumped to Onboarded State");
      emit();
    },

    restartOnboarding() {
      clearAllTimers();
      const prevTheme = state.theme;
      const prevInspector = state.inspectorOpen;
      state = buildFreshState(false);
      state.theme = prevTheme;
      state.inspectorOpen = prevInspector;
      addToast("Restarted 60-second Petra onboarding");
      emit();
    },

    toggleMachuExpanded() {
      state.machuExpanded = !state.machuExpanded;
      emit();
    },

    verifyAllergens() {
      state.allergensVerified = !state.allergensVerified;
      logDecision({
        bot: "Angkor",
        task: "Owner Sign-Off · Allergy & Kosher Tags",
        chosen: state.allergensVerified ? "PUBLISH_VERIFIED_TAGS" : "HOLD_UNVERIFIED",
        scores: [
          { label: state.allergensVerified ? "PUBLISH_VERIFIED_TAGS" : "HOLD_UNVERIFIED", prob: 0.99 },
          { label: "RECHECK_PDF", prob: 0.01 }
        ],
        latencyMs: 179
      });
      addToast(state.allergensVerified ? "Allergy & Kosher tags verified by owner" : "Allergy verification reset");
      emit();
    },

    focusCanvasTab(tab, switchMobile = false) {
      state.splitOpen = true;
      state.activeCanvasTab = tab;
      if (switchMobile) state.mobilePane = "canvas";
      emit("canvas-only");
    },

    setMobilePane(pane) {
      state.mobilePane = pane;
      emit("canvas-only");
    },

    openAngkorModal(spotlightDishId = null) {
      state.splitOpen = true;
      state.activeCanvasTab = "angkor";
      state.mobilePane = "canvas";
      state.angkorSpotlightDishId = spotlightDishId;
      emit("canvas-only");
    },

    closeAngkorModal() {
      state.angkorModalOpen = false;
      state.angkorSpotlightDishId = null;
      emit();
    },

    selectSpotlightDish(dishId) {
      state.angkorSpotlightDishId = state.angkorSpotlightDishId === dishId ? null : dishId;
      emit();
    },

    approveCard(approvalId) {
      const card = state.approvals[approvalId];
      if (!card || card.status === "approved" || card.status === "executing") return;

      if (approvalId === "app-lunch-promo") {
        card.status = "executing";
        card.execCaption = "Angkor adding lunch banner...";
        card.execProgress = 42;
        state.bgStatus.angkor = "running";
        emit();

        schedule(() => {
          card.execCaption = "Greenwich publishing Google Maps offer...";
          card.execProgress = 82;
          state.bgStatus.angkor = "done";
          state.bgStatus.greenwich = "running";
          emit();
        }, 800);

        schedule(() => {
          card.status = "approved";
          card.execCaption = null;
          card.execProgress = 100;
          state.bgStatus.greenwich = "done";
          state.livePromoBanner = {
            headline: card.bannerHeadline,
            subtext: card.bannerSubtext,
            launchedAt: nowTime()
          };
          state.googlePosts.unshift({
            id: "post-" + Date.now(),
            title: card.bannerHeadline,
            body: card.googlePostCopy,
            date: "Just now · Approved in Petra",
            status: "Live on Google Maps",
            views: 1
          });
          logDecision({
            bot: "Petra",
            task: "Execute Approved Play · 15-Min £12 Express Lunch",
            chosen: "DISPATCH_ANGKOR_AND_GREENWICH",
            scores: [
              { label: "DISPATCH_ANGKOR_AND_GREENWICH", prob: 0.99 },
              { label: "HOLD_SCHEDULE", prob: 0.01 }
            ],
            latencyMs: 184
          });
          state.chatMessages.push({
            id: "rcpt-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: "Published ✓ **Angkor** added the **15-Min £12 Express Lunch** hero banner to your interactive menu, and **Greenwich** posted the matching offer to Google Maps."
          });
          addToast("Published ✓ Express Lunch live on Angkor & Greenwich");
          emit();
        }, 1600);
        return;
      }

      if (approvalId === "app-review-2star") {
        card.status = "executing";
        card.execCaption = "Greenwich posting reply to Google Maps...";
        card.execProgress = 64;
        state.bgStatus.greenwich = "running";
        emit();

        schedule(() => {
          card.status = "approved";
          card.execCaption = null;
          card.execProgress = 100;
          state.bgStatus.greenwich = "done";
          const rev = state.reviews.find((r) => r.id === card.reviewId);
          if (rev) {
            rev.status = "replied_approved";
            rev.reply = card.replyDraft;
            rev.decisionNote = "Owner-approved de-escalation published via Greenwich";
          }
          logDecision({
            bot: "Greenwich",
            task: "Publish Owner-Approved 2★ Reply",
            chosen: "POST_REPLY_VERIFIED",
            scores: [
              { label: "POST_REPLY_VERIFIED", prob: 0.99 },
              { label: "HOLD_TONE", prob: 0.01 }
            ],
            latencyMs: 191
          });
          state.chatMessages.push({
            id: "rcpt-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: "Replied ✓ **Greenwich** published your de-escalation reply to Marcus T.'s 2★ review on Google Maps and noted the complimentary mint tea & baklava for your team."
          });
          addToast("Replied · Owner Approved ✓");
          emit();
        }, 1200);
        return;
      }

      // Custom approval card
      card.status = "executing";
      card.execCaption = "Publishing across Angkor & Greenwich...";
      card.execProgress = 68;
      emit();

      schedule(() => {
        card.status = "approved";
        card.execCaption = null;
        card.execProgress = 100;
        state.livePromoBanner = {
          headline: card.bannerHeadline || card.title,
          subtext: card.bannerSubtext || card.summary,
          launchedAt: nowTime()
        };
        state.googlePosts.unshift({
          id: "post-" + Date.now(),
          title: card.bannerHeadline || card.title,
          body: card.googlePostCopy || card.summary,
          date: "Just now · Approved in Petra",
          status: "Live on Google Maps",
          views: 1
        });
        logDecision({
          bot: "Petra",
          task: `Execute Approved Play · ${card.title}`,
          chosen: "DISPATCH_LIVE",
          scores: [
            { label: "DISPATCH_LIVE", prob: 0.98 },
            { label: "DEFER", prob: 0.02 }
          ]
        });
        addToast(`Published ✓ ${card.title}`);
        emit();
      }, 1100);
    },

    skipCard(approvalId) {
      const card = state.approvals[approvalId];
      if (!card || card.status === "executing") return;
      card.status = "skipped";
      logDecision({
        bot: "Petra",
        task: `Owner Skipped · ${card.taskId}`,
        chosen: "ARCHIVE_TO_MEMORY",
        scores: [
          { label: "ARCHIVE_TO_MEMORY", prob: 0.97 },
          { label: "SNOOZE_7D", prob: 0.03 }
        ]
      });
      addToast("Skipped — Petra logged your preference");
      emit();
    },

    openEditApproval(approvalId) {
      state.editingApprovalId = approvalId;
      emit();
    },

    saveEditedApproval(approvalId, newText) {
      const card = state.approvals[approvalId];
      if (!card) return;
      if (card.replyDraft !== undefined) {
        card.replyDraft = newText;
      } else {
        card.googlePostCopy = newText;
        card.bannerSubtext = newText;
      }
      state.editingApprovalId = null;
      addToast("Draft updated — ready to approve");
      emit();
    },

    // Unified Owner Input Handler (Onboarding Q1→Q3 + Ongoing Chat with realistic thinking states)
    sendOwnerMessage(rawText) {
      if (state.isBusy) return;
      const text = rawText.trim();
      if (!text) return;

      state.chatMessages.push({
        id: "u-" + Date.now(),
        sender: "owner",
        time: nowTime(),
        text
      });

      // --- ONBOARDING STEP 1 -> 2 (~1.1s live lookup) ---
      if (state.onboardingStep === 1) {
        const parts = text.split(/—|-|,/).map((p) => p.trim()).filter(Boolean);
        const rName = parts[0] || "Saffron & Cedar";
        const rLoc = parts.slice(1).join(", ") || "Soho, London";

        state.isBusy = true;
        state.petraThinking = { label: `Petra · Locating ${rName} in ${rLoc}...` };
        emit();

        schedule(() => {
          state.restaurantDisplay = rName;
          state.neighborhoodDisplay = rLoc;
          state.onboardingStep = 2;
          state.petraThinking = null;
          state.isBusy = false;

          logDecision({
            bot: "Petra",
            task: "Onboarding Q1 · Entity & Location Resolution",
            chosen: "PROCEED_TO_MENU_MAPS_Q2",
            scores: [
              { label: "PROCEED_TO_MENU_MAPS_Q2", prob: 0.98 },
              { label: "CLARIFY_LOCATION", prob: 0.02 }
            ],
            latencyMs: 184
          });

          state.chatMessages.push({
            id: "ob-q2-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: `Found **${state.restaurantDisplay}** in **${state.neighborhoodDisplay}**.\n\n**Next:** share your current menu (PDF or link) and Google Maps listing so my background squad can start immediately.`
          });
          emit();
        }, 1100);
        return;
      }

      // --- ONBOARDING STEP 2 -> 3 (Trigger Split-Screen + Live Squad Mission Radar on Right Pane) ---
      if (state.onboardingStep === 2) {
        state.isBusy = true;
        state.petraThinking = { label: "Petra · Checking Decision 1 (192ms) · Waking 3 specialists..." };
        emit("full");

        schedule(() => {
          state.onboardingStep = 3;
          state.splitOpen = true;
          state.activeCanvasTab = "radar";
          state.petraThinking = null;
          state.isBusy = false;

          logDecision({
            bot: "Petra",
            task: "Onboarding Q2 · Dispatch 3 Background Specialists",
            chosen: "FAN_OUT_MACHU_ANGKOR_GREENWICH",
            scores: [
              { label: "FAN_OUT_MACHU_ANGKOR_GREENWICH", prob: 0.99 },
              { label: "REQUEST_CLEARER_PDF", prob: 0.01 }
            ],
            latencyMs: 192
          });

          state.chatMessages.push({
            id: "ob-bg-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: "Got both! Your **Live Squad Mission Radar** just opened on the right — Machu, Angkor, and Greenwich are working in parallel.\n\nWhile they wrap up, **one quick question to set your guardrails:** how should we handle reviews, promos, and allergy/Kosher tags?",
            handoff: { tab: "radar", bot: "petra", label: "⚡ Live Squad Mission Radar · Active on Right →" }
          });

          runSquadDispatchChoreography();
        }, 550);
        return;
      }

      // --- ONBOARDING STEP 3 -> 4 (Staggered delivery of 3 attributed OpenUI cards) ---
      if (state.onboardingStep === 3) {
        state.guardrailsText = text;
        deliverSquadCardsStaggered();
        return;
      }

      // --- ONGOING POST-ONBOARDING CHAT ---
      const lower = text.toLowerCase();
      state.isBusy = true;

      if (lower.includes("lamb") && (lower.includes("sold out") || lower.includes("out") || lower.includes("stock"))) {
        state.petraThinking = { label: "Petra routing → Angkor updating live menu..." };
        state.bgStatus.angkor = "running";
        emit();

        schedule(() => {
          const lamb = state.dishes.find((d) => d.id === "dish-lamb");
          const willBeSoldOut = lamb ? !lamb.soldOut : true;
          if (lamb) lamb.soldOut = willBeSoldOut;

          state.bgStatus.angkor = "done";
          state.petraThinking = null;
          state.isBusy = false;

          logDecision({
            bot: "Petra",
            task: "Intent Route · Live Menu Availability",
            chosen: "ROUTE_ANGKOR_INSTANT",
            scores: [
              { label: "ROUTE_ANGKOR_INSTANT", prob: 0.98 },
              { label: "REQUIRE_APPROVAL", prob: 0.02 }
            ],
            latencyMs: 181
          });

          state.activeCanvasTab = "angkor";
          state.chatMessages.push({
            id: "p-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: willBeSoldOut
              ? "Updated ✓ **Angkor** marked **Charcoal Lamb Platter (£19.50)** as **Sold Out** on your live menu and is highlighting **Saffron Chicken Shish** instead."
              : "Back in stock ✓ **Angkor** re-enabled **Charcoal Lamb Platter (£19.50)** on your live menu.",
            handoff: { tab: "angkor", bot: "angkor", label: "🍽️ View Updated Angkor Menu · Focus →" }
          });
          addToast(willBeSoldOut ? "Charcoal Lamb Platter marked Sold Out" : "Charcoal Lamb Platter back in stock");
          emit("full");
        }, 1400);
        return;
      }

      if (lower.includes("pulse") || lower.includes("competitor") || lower.includes("rival") || lower.includes("gap")) {
        state.petraThinking = { label: "Petra routing → Machu refreshing Soho rival pulse..." };
        state.bgStatus.machu = "running";
        emit("full");

        schedule(() => {
          state.bgStatus.machu = "done";
          state.petraThinking = null;
          state.isBusy = false;
          state.activeCanvasTab = "machu";

          logDecision({
            bot: "Petra",
            task: "Intent Route · Weekly Competitor Pulse",
            chosen: "ROUTE_MACHU_BRIEF",
            scores: [
              { label: "ROUTE_MACHU_BRIEF", prob: 0.97 },
              { label: "GENERAL_CHAT", prob: 0.03 }
            ],
            latencyMs: 189
          });
          state.chatMessages.push({
            id: "p-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: "Refreshed **Machu's** Soho competitor pulse on your Live Squad Canvas:",
            handoff: { tab: "machu", bot: "machu", label: "📊 Machu's Competitor Pulse · Focus →" }
          });
          emit("full");
        }, 1200);
        return;
      }

      if (lower.includes("menu") && (lower.includes("open") || lower.includes("test") || lower.includes("preview"))) {
        state.petraThinking = { label: "Petra · Opening Angkor interactive menu preview..." };
        emit();

        schedule(() => {
          state.petraThinking = null;
          state.isBusy = false;
          state.angkorModalOpen = true;
          state.chatMessages.push({
            id: "p-" + Date.now(),
            sender: "petra",
            time: nowTime(),
            text: "Opening **Angkor's** interactive menu preview — test languages, voice/group filtering, and dish raves, then close right back into our chat."
          });
          emit();
        }, 550);
        return;
      }

      // Custom owner prompt -> Guardrail draft
      state.petraThinking = { label: "Petra · Checking Decision 1 guardrails (186ms)..." };
      emit();

      schedule(() => {
        state.petraThinking = null;
        state.isBusy = false;

        const newId = "app-custom-" + Date.now();
        state.approvals[newId] = {
          id: newId,
          sourceBot: "petra",
          title: "Custom Promo / Storefront Update",
          taskId: "task-" + Math.floor(206 + Math.random() * 80),
          category: "Owner-Requested Play",
          status: "pending",
          summary: `Prepared from your request: "${text}"`,
          bannerHeadline: text.length > 52 ? text.slice(0, 52) + "…" : text,
          bannerSubtext: "Synced to Angkor's live menu banner & Greenwich's Google Maps profile.",
          googlePostCopy: `${state.restaurantDisplay} (${state.neighborhoodDisplay}) — ${text}.`,
          targets: ["Angkor Menu Banner", "Greenwich Google Maps Post"],
          decisionConfidence: 0.95
        };
        logDecision({
          bot: "Petra",
          task: "Guardrail Gate · Custom Promo Draft",
          chosen: "REQUIRE_OWNER_1TAP",
          scores: [
            { label: "REQUIRE_OWNER_1TAP", prob: 0.95 },
            { label: "AUTO_EXECUTE", prob: 0.05 }
          ],
          latencyMs: 186
        });
        state.chatMessages.push({
          id: "p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Drafted! Review and tap **Approve & Publish** to push this across Angkor and Greenwich:",
          openui: { type: "custom-approval", approvalId: newId }
        });
        emit();
      }, 950);
    },

    // Angkor Interactive Modal Controls
    setAngkorLang(lang) {
      state.angkorLang = lang;
      logDecision({
        bot: "Angkor",
        task: `Language Switch · ${state.languages[lang].label}`,
        chosen: `LOCALE_${lang.toUpperCase()}`,
        scores: [
          { label: `LOCALE_${lang.toUpperCase()}`, prob: 0.99 },
          { label: "FALLBACK_EN", prob: 0.01 }
        ],
        latencyMs: 168
      });
      emit();
    },

    triggerVoiceDemo() {
      if (state.angkorEvaluating) return;
      state.angkorEvaluating = true;
      state.angkorEvalText = "Decision 1 evaluating dishes × dietary rules (210ms)...";
      state.angkorVoiceActive = true;
      emit();

      schedule(() => {
        state.angkorEvaluating = false;
        state.angkorEvalText = "";
        if (state.angkorLang === "en") {
          state.angkorFilters.groupPreset = true;
          state.angkorFilters.nutFree = true;
        } else if (state.angkorLang === "ar") {
          state.angkorFilters.halal = true;
          state.angkorFilters.nutFree = true;
        } else {
          state.angkorFilters.nutFree = true;
          state.angkorFilters.vegan = true;
        }
        logDecision({
          bot: "Angkor",
          task: `Spoken Query Filter (${state.languages[state.angkorLang].label})`,
          chosen: "FILTER_TABLE_CONSTRAINTS",
          scores: [
            { label: "FILTER_TABLE_CONSTRAINTS", prob: 0.97 },
            { label: "DISH_DETAIL_LOOKUP", prob: 0.02 },
            { label: "GENERAL_GREETING", prob: 0.01 }
          ],
          latencyMs: 210
        });
        addToast("Voice filter applied in " + state.languages[state.angkorLang].label);
        emit();

        schedule(() => {
          state.angkorVoiceActive = false;
          emit();
        }, 2400);
      }, 360);
    },

    toggleAngkorFilter(key) {
      state.angkorFilters[key] = !state.angkorFilters[key];
      const activeList = Object.entries(state.angkorFilters)
        .filter(([, v]) => v)
        .map(([k]) => k)
        .join("+") || "ALL";
      logDecision({
        bot: "Angkor",
        task: `Dietary/Group Filter · ${activeList}`,
        chosen: "EVAL_DISH_COMPATIBILITY",
        scores: [
          { label: "EVAL_DISH_COMPATIBILITY", prob: 0.99 },
          { label: "FLAG_ALLERGEN_WARN", prob: 0.01 }
        ],
        latencyMs: 183
      });
      emit();
    },

    clearAngkorFilters() {
      state.angkorFilters = {
        halal: false,
        kosher: false,
        nutFree: false,
        vegan: false,
        groupPreset: false
      };
      emit();
    }
  };

  window.TS_STORE = actions;
})();
