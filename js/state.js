// Reactive Client-Side State Store — Petra-Only Single-Interface Demo

(function () {
  const listeners = new Set();

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTime() {
    return new Date().toTimeString().slice(0, 5);
  }

  function nowClock() {
    return new Date().toTimeString().slice(0, 8);
  }

  function buildFreshState(skipOnboarding = false) {
    const base = deepClone(window.TS_INITIAL_DATA);
    const s = {
      ...base,
      theme: "light",
      inspectorOpen: false,
      // Onboarding stage: 1 = Q1 Restaurant, 2 = Q2 Menu+Maps, 3 = Q3 Guardrails, 4 = Onboarded
      onboardingStep: skipOnboarding ? 4 : 1,
      restaurantDisplay: skipOnboarding ? "Saffron & Cedar" : "New Restaurant",
      neighborhoodDisplay: skipOnboarding ? "Soho, London" : "Onboarding with Petra",
      guardrailsText: skipOnboarding
        ? "Auto-reply 4–5★, ask me on 1–3★ & promos, require my sign-off on allergy/Kosher tags"
        : "",
      // Background squad passive statuses
      bgStatus: {
        machu: skipOnboarding ? "done" : "idle",
        angkor: skipOnboarding ? "done" : "idle",
        greenwich: skipOnboarding ? "done" : "idle"
      },
      // Owner Allergy & Kosher verification on Angkor card
      allergensVerified: false,
      // Expandable full rival matrix inside Machu's chat card
      machuExpanded: false,
      // Angkor modal & interactive controls
      angkorModalOpen: false,
      angkorLang: "en",
      angkorVoiceActive: false,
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
        text: `Welcome back! Your squad is live for **${s.restaurantDisplay} (${s.neighborhoodDisplay})** with your rules active: *${s.guardrailsText}*. Here is your Day-1 squad delivery — everything stays right here in our chat:`
      },
      {
        id: "card-machu-msg",
        sender: "petra",
        time: "09:11",
        text: "First, **Machu** benchmarked your 5 nearest Soho rivals across Google Maps and Deliveroo/Uber Eats and found a clear weekday lunch opening:",
        openui: { type: "machu-dossier" }
      },
      {
        id: "card-angkor-msg",
        sender: "petra",
        time: "09:12",
        text: "Second, **Angkor** transformed your PDF menu into a multi-language interactive showcase *(discovery only — no ordering in MVP)*. Please verify the extracted Allergy/Kosher tags or test the menu live:",
        openui: { type: "angkor-preview" }
      },
      {
        id: "card-greenwich-msg",
        sender: "petra",
        time: "09:13",
        text: "Third, **Greenwich** synced your Google Business Profile, auto-replied to your 5★ weekend reviews in your brand voice, and escalated one 2★ review for your sign-off:",
        openui: { type: "greenwich-snapshot" }
      }
    ];
  }

  let state = buildFreshState(false);

  function emit() {
    listeners.forEach((fn) => fn(state));
  }

  function addToast(message) {
    const id = "t-" + Date.now() + Math.random().toString(36).slice(2, 6);
    state.toasts.push({ id, message });
    emit();
    setTimeout(() => {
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

  function deliverSquadCards() {
    state.onboardingStep = 4;
    state.bgStatus = { machu: "done", angkor: "done", greenwich: "done" };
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

    state.chatMessages.push(
      {
        id: "deliv-1-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: `Rules locked in. Your background squad just finished — here's your Day-1 bundle for **${state.restaurantDisplay}**, all controlled right here:`,
        openui: { type: "machu-dossier" }
      },
      {
        id: "deliv-2-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: "Next up, **Angkor** built your interactive menu preview *(no ordering/cart in MVP)* from your uploaded PDF. Verify your Allergy/Kosher tags or test it live right here:",
        openui: { type: "angkor-preview" }
      },
      {
        id: "deliv-3-" + Date.now(),
        sender: "petra",
        time: nowTime(),
        text: "Finally, **Greenwich** synced your Google Maps reviews, auto-replied to your 5★ diners, and flagged one 2★ review per your guardrail:",
        openui: { type: "greenwich-snapshot" }
      }
    );
    addToast("Squad onboarding complete — 3 live OpenUI cards delivered");
    emit();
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
      const prevTheme = state.theme;
      const prevInspector = state.inspectorOpen;
      state = buildFreshState(true);
      state.theme = prevTheme;
      state.inspectorOpen = prevInspector;
      addToast("Jumped to Onboarded State");
      emit();
    },

    restartOnboarding() {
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

    openAngkorModal(spotlightDishId = null) {
      state.angkorModalOpen = true;
      state.angkorSpotlightDishId = spotlightDishId;
      emit();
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
      if (!card || card.status === "approved") return;
      card.status = "approved";

      if (approvalId === "app-lunch-promo") {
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
          ]
        });
        state.chatMessages.push({
          id: "rcpt-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Done! **Angkor** added the **15-Min £12 Express Lunch** hero banner to your interactive menu, and **Greenwich** published the matching offer to Google Maps. Tap **Test Interactive Menu** above to see it live."
        });
        addToast("Approved: 15-Min £12 Express Lunch live on Angkor & Greenwich");
      } else if (approvalId === "app-review-2star") {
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
          ]
        });
        state.chatMessages.push({
          id: "rcpt-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Sent! **Greenwich** posted your de-escalation reply to Marcus T.'s 2★ review on Google Maps and noted the complimentary mint tea & baklava for your team."
        });
        addToast("Approved: Reply posted to Marcus T. on Google Maps");
      } else {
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
        addToast(`Approved: ${card.title}`);
      }
      emit();
    },

    skipCard(approvalId) {
      const card = state.approvals[approvalId];
      if (!card) return;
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

    // Unified Owner Input Handler (Onboarding Q1→Q3 + Ongoing Chat)
    sendOwnerMessage(rawText) {
      const text = rawText.trim();
      if (!text) return;

      state.chatMessages.push({
        id: "u-" + Date.now(),
        sender: "owner",
        time: nowTime(),
        text
      });

      // --- ONBOARDING STEP 1 -> 2 ---
      if (state.onboardingStep === 1) {
        const parts = text.split(/—|-|,/).map((p) => p.trim()).filter(Boolean);
        state.restaurantDisplay = parts[0] || "Saffron & Cedar";
        state.neighborhoodDisplay = parts.slice(1).join(", ") || "Soho, London";
        state.onboardingStep = 2;

        logDecision({
          bot: "Petra",
          task: "Onboarding Q1 · Entity Extraction",
          chosen: "PROCEED_TO_MENU_MAPS_Q2",
          scores: [
            { label: "PROCEED_TO_MENU_MAPS_Q2", prob: 0.98 },
            { label: "CLARIFY_LOCATION", prob: 0.02 }
          ],
          latencyMs: 181
        });

        state.chatMessages.push({
          id: "ob-q2-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: `Lovely — setting up **${state.restaurantDisplay}** in **${state.neighborhoodDisplay}**.\n\n**Next:** share your current menu (PDF or link) and Google Maps listing so my background squad can get to work right away.`
        });
        emit();
        return;
      }

      // --- ONBOARDING STEP 2 -> 3 (Trigger Background Squad Progress Pills) ---
      if (state.onboardingStep === 2) {
        state.onboardingStep = 3;
        state.bgStatus = { machu: "running", angkor: "running", greenwich: "running" };

        logDecision({
          bot: "Petra",
          task: "Onboarding Q2 · Dispatch 3 Background Specialists",
          chosen: "FAN_OUT_MACHU_ANGKOR_GREENWICH",
          scores: [
            { label: "FAN_OUT_MACHU_ANGKOR_GREENWICH", prob: 0.99 },
            { label: "REQUEST_CLEARER_PDF", prob: 0.01 }
          ],
          latencyMs: 196
        });

        state.chatMessages.push({
          id: "ob-bg-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Got both! Your squad is working quietly in the background right now. While they finish (~10s), **one last question to set your guardrails:** how should we handle reviews, promos, and allergy/Kosher tags?",
          openui: { type: "bg-progress" }
        });
        emit();
        return;
      }

      // --- ONBOARDING STEP 3 -> 4 (Deliver 3 Attributed OpenUI Cards) ---
      if (state.onboardingStep === 3) {
        state.guardrailsText = text;
        deliverSquadCards();
        return;
      }

      // --- ONGOING POST-ONBOARDING CHAT ---
      const lower = text.toLowerCase();

      if (lower.includes("lamb") && (lower.includes("sold out") || lower.includes("out") || lower.includes("stock"))) {
        const lamb = state.dishes.find((d) => d.id === "dish-lamb");
        const willBeSoldOut = lamb ? !lamb.soldOut : true;
        if (lamb) lamb.soldOut = willBeSoldOut;

        logDecision({
          bot: "Petra",
          task: "Intent Route · Live Menu Availability",
          chosen: "ROUTE_ANGKOR_INSTANT",
          scores: [
            { label: "ROUTE_ANGKOR_INSTANT", prob: 0.98 },
            { label: "REQUIRE_APPROVAL", prob: 0.02 }
          ]
        });

        state.chatMessages.push({
          id: "p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: willBeSoldOut
            ? "Updated! **Angkor** marked **Charcoal Lamb Platter (£19.50)** as **Sold Out** on your live menu and is highlighting **Saffron Chicken Shish** instead."
            : "Back in stock! **Angkor** re-enabled **Charcoal Lamb Platter (£19.50)** on your live menu.",
          openui: { type: "angkor-preview" }
        });
        addToast(willBeSoldOut ? "Charcoal Lamb Platter marked Sold Out" : "Charcoal Lamb Platter back in stock");
      } else if (lower.includes("pulse") || lower.includes("competitor") || lower.includes("rival") || lower.includes("gap")) {
        logDecision({
          bot: "Petra",
          task: "Intent Route · Weekly Competitor Pulse",
          chosen: "ROUTE_MACHU_BRIEF",
          scores: [
            { label: "ROUTE_MACHU_BRIEF", prob: 0.97 },
            { label: "GENERAL_CHAT", prob: 0.03 }
          ]
        });
        state.chatMessages.push({
          id: "p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Here is **Machu's** latest Soho competitor pulse (Google Maps + UK Deliveroo/Uber Eats):",
          openui: { type: "machu-dossier" }
        });
      } else if (lower.includes("menu") && (lower.includes("open") || lower.includes("test") || lower.includes("preview"))) {
        state.angkorModalOpen = true;
        state.chatMessages.push({
          id: "p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Opening **Angkor's** interactive menu preview for you — test languages, voice/group filtering, and dish raves, then close right back into our chat."
        });
      } else {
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
          ]
        });
        state.chatMessages.push({
          id: "p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Drafted! Review and tap **Approve & Publish** to push this across Angkor and Greenwich:",
          openui: { type: "custom-approval", approvalId: newId }
        });
      }

      emit();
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
      state.angkorVoiceActive = true;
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
        latencyMs: 202
      });
      addToast("Voice filter applied in " + state.languages[state.angkorLang].label);
      emit();
      setTimeout(() => {
        state.angkorVoiceActive = false;
        emit();
      }, 2600);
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
