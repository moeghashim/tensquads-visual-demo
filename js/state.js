// Reactive Client-Side State Store for tensquads Visual Demo

(function () {
  const listeners = new Set();

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 5);
  }

  function nowClock() {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  }

  const state = {
    ...deepClone(window.TS_INITIAL_DATA),
    theme: "light",
    activeView: "petra", // petra | machu | angkor | greenwich
    inspectorOpen: false,
    mobileNavOpen: false,
    activeLoopNodes: ["machu", "petra"], // highlights active compounding loop steps
    // Angkor filters
    angkorLang: "en",
    angkorVoiceActive: false,
    angkorFilters: {
      halal: false,
      kosher: false,
      nutFree: false,
      vegan: false,
      groupPreset: false // "3 adults + 1 kid, 1 Kosher"
    },
    editingApprovalId: null,
    selectedDishId: null,
    toasts: []
  };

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
    }, 3400);
  }

  function logDecision({ bot, task, chosen, scores, latencyMs }) {
    const ms = latencyMs || Math.floor(178 + Math.random() * 58);
    state.decisionLogs.unshift({
      id: "d1-" + Date.now(),
      time: nowClock(),
      bot,
      task,
      latencyMs: ms,
      outputTokens: 0,
      chosen,
      scores
    });
    if (state.decisionLogs.length > 24) {
      state.decisionLogs.pop();
    }
  }

  function updatePendingBadges() {
    const pending = Object.values(state.approvals).filter((a) => a.status === "pending").length;
    state.bots.petra.status = pending > 0 ? "waiting" : "done";
    state.bots.petra.statusLabel = pending > 0 ? `${pending} approval${pending > 1 ? "s" : ""} waiting` : "All caught up";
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

    setView(view) {
      state.activeView = view;
      state.mobileNavOpen = false;
      emit();
    },

    toggleMobileNav() {
      state.mobileNavOpen = !state.mobileNavOpen;
      emit();
    },

    toggleInspector() {
      state.inspectorOpen = !state.inspectorOpen;
      emit();
    },

    // Approve a Petra 1-tap Approval Card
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
          date: "Just now · Approved via Petra",
          status: "Live on Google Maps",
          views: 1
        });
        state.activeLoopNodes = ["machu", "petra", "angkor", "greenwich"];
        state.bots.angkor.statusLabel = "Promo banner live";
        logDecision({
          bot: "Petra",
          task: "Execute Approved Play · Lunch Counter-Offer",
          chosen: "DISPATCH_ANGKOR_AND_GREENWICH",
          scores: [
            { label: "DISPATCH_ANGKOR_AND_GREENWICH", prob: 0.99 },
            { label: "HOLD_FOR_SCHEDULE", prob: 0.01 }
          ]
        });
        state.chatMessages.push({
          id: "msg-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Done! Angkor published the 15-Min Express Charcoal Lunch banner on your live menu, and Greenwich posted the matching offer to Google Maps.",
          openui: {
            type: "action-receipt",
            title: "Play Published Across 2 Specialists",
            links: [
              { label: "Preview Banner on Angkor", view: "angkor" },
              { label: "View Google Post on Greenwich", view: "greenwich" }
            ]
          }
        });
        addToast("Approved: Express Lunch live on Angkor & Greenwich");
      } else if (approvalId === "app-review-2star") {
        const rev = state.reviews.find((r) => r.id === card.reviewId);
        if (rev) {
          rev.status = "replied_approved";
          rev.reply = card.replyDraft;
          rev.decisionNote = "Owner-approved de-escalation published via Greenwich";
        }
        state.bots.greenwich.status = "done";
        state.bots.greenwich.statusLabel = "All reviews replied";
        state.activeLoopNodes = ["greenwich", "petra"];
        logDecision({
          bot: "Greenwich",
          task: "Publish Owner-Approved 2★ Reply",
          chosen: "POST_REPLY_VERIFIED",
          scores: [
            { label: "POST_REPLY_VERIFIED", prob: 0.99 },
            { label: "RECHECK_TONE", prob: 0.01 }
          ]
        });
        state.chatMessages.push({
          id: "msg-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Sent! Greenwich published your de-escalation reply to Marcus T.'s 2★ review on Google Maps and logged the complimentary mint tea & baklava note for your front-of-house team.",
          openui: {
            type: "action-receipt",
            title: "Google Maps Reply Published",
            links: [{ label: "View Updated Review on Greenwich", view: "greenwich" }]
          }
        });
        addToast("Approved: Reply sent to Marcus T. on Google Maps");
      } else {
        // Dynamic user-requested approval card (e.g. weekend mezze post)
        state.googlePosts.unshift({
          id: "post-" + Date.now(),
          title: card.bannerHeadline || card.title,
          body: card.googlePostCopy || card.summary,
          date: "Just now · Approved via Petra",
          status: "Live on Google Maps",
          views: 1
        });
        state.livePromoBanner = {
          headline: card.bannerHeadline || card.title,
          subtext: card.bannerSubtext || card.summary,
          launchedAt: nowTime()
        };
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

      updatePendingBadges();
      emit();
    },

    skipCard(approvalId) {
      const card = state.approvals[approvalId];
      if (!card) return;
      card.status = "skipped";
      updatePendingBadges();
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

    // Pitch Machu's counter-offer from Machu view straight into Petra
    pitchCounterOfferToPetra() {
      state.activeView = "petra";
      if (state.approvals["app-lunch-promo"].status !== "approved") {
        addToast("Jumped to Petra's 1-tap Approval Card");
      } else {
        addToast("Counter-offer is already live on Angkor & Greenwich");
      }
      emit();
    },

    // Owner Chat Prompt Handler
    sendOwnerPrompt(rawText) {
      const text = rawText.trim();
      if (!text) return;

      state.chatMessages.push({
        id: "msg-u-" + Date.now(),
        sender: "owner",
        time: nowTime(),
        text
      });

      const lower = text.toLowerCase();

      if (lower.includes("lamb") && (lower.includes("sold out") || lower.includes("out") || lower.includes("86"))) {
        const lamb = state.dishes.find((d) => d.id === "dish-lamb");
        const willBeSoldOut = lamb ? !lamb.soldOut : true;
        if (lamb) lamb.soldOut = willBeSoldOut;

        logDecision({
          bot: "Petra",
          task: "Intent Route · Menu Availability Update",
          chosen: "ROUTE_ANGKOR_INSTANT",
          scores: [
            { label: "ROUTE_ANGKOR_INSTANT", prob: 0.97 },
            { label: "REQUIRE_APPROVAL", prob: 0.02 },
            { label: "CLARIFY_ITEM", prob: 0.01 }
          ]
        });
        state.activeLoopNodes = ["petra", "angkor"];
        state.chatMessages.push({
          id: "msg-p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: willBeSoldOut
            ? "Updated! Angkor just marked **Charcoal Lamb Platter (£19.50)** as Sold Out on your live interactive menu and is recommending **Saffron Chicken Shish** as the charcoal alternative."
            : "Back in stock! Angkor re-enabled **Charcoal Lamb Platter (£19.50)** on your live interactive menu.",
          openui: {
            type: "action-receipt",
            title: willBeSoldOut ? "Angkor Menu Synced · Item Sold Out" : "Angkor Menu Synced · Back In Stock",
            links: [{ label: "Inspect on Angkor Menu", view: "angkor" }]
          }
        });
        addToast(willBeSoldOut ? "Charcoal Lamb Platter marked Sold Out on Angkor" : "Charcoal Lamb Platter back in stock");
      } else if (lower.includes("gap") || lower.includes("competitor") || lower.includes("rival") || lower.includes("machu")) {
        logDecision({
          bot: "Petra",
          task: "Intent Route · Competitor Gap Brief",
          chosen: "ROUTE_MACHU_BRIEF",
          scores: [
            { label: "ROUTE_MACHU_BRIEF", prob: 0.98 },
            { label: "ROUTE_GREENWICH", prob: 0.01 },
            { label: "GENERAL_CHAT", prob: 0.01 }
          ]
        });
        state.activeLoopNodes = ["machu", "petra"];
        state.chatMessages.push({
          id: "msg-p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Here is Machu's 1-screen Soho competitor gap snapshot (backed by 269 rival reviews & Deliveroo/Uber Eats checks):",
          openui: {
            type: "machu-gap-card"
          }
        });
      } else if (lower.includes("review") || lower.includes("google") || lower.includes("greenwich") || lower.includes("rave")) {
        logDecision({
          bot: "Petra",
          task: "Intent Route · Review Sentiment Pulse",
          chosen: "ROUTE_GREENWICH_SUMMARY",
          scores: [
            { label: "ROUTE_GREENWICH_SUMMARY", prob: 0.96 },
            { label: "ROUTE_MACHU", prob: 0.03 },
            { label: "GENERAL_CHAT", prob: 0.01 }
          ]
        });
        state.activeLoopNodes = ["greenwich", "petra"];
        state.chatMessages.push({
          id: "msg-p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Greenwich reports **4.7 ★ across 214 reviews** (+0.2 in 60 days). Top raved dishes synced to Angkor this week: **Smoky Charcoal Hummus** (11 mentions) and **Charcoal Lamb Platter** (9 mentions).",
          openui: {
            type: "action-receipt",
            title: "Greenwich Live Review Pulse",
            links: [{ label: "Open Greenwich Reviews & Profile", view: "greenwich" }]
          }
        });
      } else {
        // Draft a custom 1-tap Approval Card
        const newId = "app-custom-" + Date.now();
        state.approvals[newId] = {
          id: newId,
          sourceBot: "petra",
          title: "Publish Custom Promo / Update",
          taskId: "task-" + Math.floor(206 + Math.random() * 80),
          category: "Owner-Requested Play",
          status: "pending",
          summary: `Drafted from your message: "${text}"`,
          bannerHeadline: text.length > 52 ? text.slice(0, 52) + "…" : text,
          bannerSubtext: "Live on Saffron & Cedar's Angkor menu & Google Maps profile.",
          googlePostCopy: `Saffron & Cedar Soho — ${text}. Visit us at 42 Berwick St or browse our interactive menu.`,
          targets: ["Angkor Menu Banner", "Greenwich Google Post"],
          decisionConfidence: 0.95
        };
        updatePendingBadges();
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
          id: "msg-p-" + Date.now(),
          sender: "petra",
          time: nowTime(),
          text: "Got it — I drafted a ready-to-publish update for Angkor and Greenwich. Review and tap Approve when you're ready:",
          openui: {
            type: "approval",
            approvalId: newId
          }
        });
      }

      emit();
    },

    // Angkor Controls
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
      // Automatically activate the group preset if in EN, or nutFree + halal in AR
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
        latencyMs: 204
      });
      addToast("Angkor voice filter applied in " + state.languages[state.angkorLang].label);
      emit();
      setTimeout(() => {
        state.angkorVoiceActive = false;
        emit();
      }, 2800);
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
        latencyMs: 182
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
    },

    openDishModal(dishId) {
      state.selectedDishId = dishId;
      emit();
    },

    closeDishModal() {
      state.selectedDishId = null;
      emit();
    }
  };

  window.TS_STORE = actions;
})();
