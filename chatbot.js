(function initGlobalConsultChatbot(global) {
  const cfg = global.GC_CHATBOT_CONFIG;
  const i18n = global.GC_CHATBOT_I18N;
  const api = global.GC_CHATBOT_API;

  if (!cfg || !i18n || !api) return;

  const salesIntents = new Set([
    "company_registration",
    "accounting",
    "tax_consulting",
    "vat",
    "legal_support",
    "international_business",
  ]);

  const nonSalesIntents = new Set(["existing_client_support", "partnership", "careers", "irrelevant"]);

  const scenarioNotes = [
    "1) cold lead -> company registration -> booked",
    "2) cold lead -> accounting -> booked",
    "3) VAT lead -> objection -> then booked",
    "4) too expensive -> callback requested",
    "5) need to think -> nurture later",
    "6) already have accountant -> second opinion route",
    "7) existing client -> support route",
    "8) immediate human request -> handoff route",
  ];

  function uid(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function detectLangFromPath() {
    const first = location.pathname.split("/").filter(Boolean)[0] || "bg";
    return ["bg", "en", "ru", "uk"].includes(first) ? first : "bg";
  }

  function fmt(value) {
    return value == null ? "" : String(value);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fmt(value).trim());
  }

  function isValidPhone(value) {
    return /^\+?[0-9\s()-]{7,}$/.test(fmt(value).trim());
  }

  function createLead(language) {
    return {
      leadId: uid("lead"),
      sessionId: uid("session"),
      createdAt: new Date().toISOString(),
      language,
      leadStage: "cold",
      leadScore: 0,
      intentCategory: "irrelevant",
      companyExists: null,
      userCountry: "",
      urgency: "",
      officePreference: "",
      serviceCategory: "",
      shortDescription: "",
      name: "",
      phone: "",
      email: "",
      selectedSlot: null,
      selectedOffice: "",
      notes: "",
      objectionsSeen: [],
      sourcePage: location.pathname,
      sourceUrl: location.href,
      handoffRequested: false,
      consentGiven: false,
    };
  }

  function buildPayload(lead) {
    return {
      metadata: {
        leadId: lead.leadId,
        sessionId: lead.sessionId,
        createdAt: lead.createdAt,
        sourcePage: lead.sourcePage,
        sourceUrl: lead.sourceUrl,
      },
      qualification: {
        language: lead.language,
        leadStage: lead.leadStage,
        leadScore: lead.leadScore,
        intentCategory: lead.intentCategory,
        serviceCategory: lead.serviceCategory,
        companyExists: lead.companyExists,
        userCountry: lead.userCountry,
        urgency: lead.urgency,
        officePreference: lead.officePreference,
        shortDescription: lead.shortDescription,
        objectionsSeen: lead.objectionsSeen,
      },
      booking: {
        selectedOffice: lead.selectedOffice,
        selectedSlot: lead.selectedSlot,
        consentGiven: lead.consentGiven,
      },
      contact: {
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
      },
      flags: {
        handoffRequested: lead.handoffRequested,
      },
      timestamps: {
        generatedAt: new Date().toISOString(),
      },
    };
  }

  function eventLogger(enabled) {
    const events = [];
    return {
      all: events,
      log(name, data = {}) {
        const item = { name, data, at: new Date().toISOString() };
        events.push(item);
        if (enabled) console.log("[GC_CHATBOT_EVENT]", item); // eslint-disable-line no-console
      },
    };
  }

  function createNode(tag, cls, attrs = {}) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  }

  function GlobalConsultChatbot() {
    this.lang = detectLangFromPath();
    this.dict = i18n[this.lang] || i18n.bg;
    this.lead = createLead(this.lang);
    this.state = {
      opened: false,
      started: false,
      flowStep: "welcome",
      slotOffset: 0,
      slotMap: {},
      typingTimer: null,
      waitingInput: false,
    };
    this.tracker = eventLogger(cfg.featureFlags.enableEventConsoleLog);
    this.session = { scenarioNotes };
    this.el = {};
  }

  GlobalConsultChatbot.prototype.t = function t(path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] != null ? acc[key] : ""), this.dict);
  };

  GlobalConsultChatbot.prototype.track = function track(name, data) {
    this.tracker.log(name, data);
  };

  GlobalConsultChatbot.prototype.render = function render() {
    const launcher = createNode("button", "gc-chat-launcher", {
      type: "button",
      "aria-label": this.t("ui.reopen"),
    });
    launcher.textContent = this.t("ui.launcher");

    const panel = createNode("section", "gc-chat-panel", {
      role: "dialog",
      "aria-label": this.t("ui.title"),
      "aria-modal": "false",
      hidden: "hidden",
    });

    panel.innerHTML = `
      <header class="gc-chat-header">
        <div>
          <h2 class="gc-chat-title">${this.t("ui.title")}</h2>
          <p class="gc-chat-subtitle">${this.t("ui.subtitle")}</p>
        </div>
        <div class="gc-chat-header-actions">
          <button type="button" class="gc-chat-ghost gc-talk-human" aria-label="${this.t("ui.talkToHuman")}">${this.t("ui.talkToHuman")}</button>
          <button type="button" class="gc-chat-icon gc-chat-min" aria-label="${this.t("ui.minimize")}">—</button>
          <button type="button" class="gc-chat-icon gc-chat-close" aria-label="${this.t("ui.close")}">×</button>
        </div>
      </header>
      <div class="gc-chat-messages" aria-live="polite"></div>
      <div class="gc-chat-sticky" hidden>
        <button type="button" class="gc-chat-cta gc-chat-cta-book">${this.t("ui.stickyBook")}</button>
        <button type="button" class="gc-chat-cta gc-chat-cta-callback">${this.t("ui.stickyCallback")}</button>
      </div>
      <div class="gc-chat-input-wrap">
        <label class="gc-chat-sr" for="gc-chat-input">Message</label>
        <input id="gc-chat-input" class="gc-chat-input" placeholder="${this.t("ui.inputPlaceholder")}" />
        <button type="button" class="gc-chat-send" aria-label="${this.t("ui.send")}">${this.t("ui.send")}</button>
      </div>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    this.el = {
      launcher,
      panel,
      messages: panel.querySelector(".gc-chat-messages"),
      input: panel.querySelector(".gc-chat-input"),
      send: panel.querySelector(".gc-chat-send"),
      close: panel.querySelector(".gc-chat-close"),
      min: panel.querySelector(".gc-chat-min"),
      talkHuman: panel.querySelector(".gc-talk-human"),
      sticky: panel.querySelector(".gc-chat-sticky"),
      stickyBook: panel.querySelector(".gc-chat-cta-book"),
      stickyCallback: panel.querySelector(".gc-chat-cta-callback"),
    };

    this.bind();
  };

  GlobalConsultChatbot.prototype.bind = function bind() {
    this.el.launcher.addEventListener("click", () => this.open());
    this.el.close.addEventListener("click", () => this.close());
    this.el.min.addEventListener("click", () => this.minimize());
    this.el.send.addEventListener("click", () => this.onUserInput());
    this.el.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.onUserInput();
      }
    });

    this.el.talkHuman.addEventListener("click", () => this.handoffHuman("header_button"));
    this.el.stickyBook.addEventListener("click", () => this.offerBooking());
    this.el.stickyCallback.addEventListener("click", () => this.requestCallback());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.state.opened) {
        this.minimize();
      }
    });

    this.el.messages.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-chip-type]");
      if (!btn) return;
      this.handleChip(btn.dataset.chipType, btn.dataset.chipValue, btn.dataset.chipLabel || btn.textContent);
    });
  };

  GlobalConsultChatbot.prototype.open = function open() {
    this.state.opened = true;
    this.el.panel.hidden = false;
    this.el.launcher.setAttribute("aria-expanded", "true");
    this.track("widget_opened", { sessionId: this.lead.sessionId });

    if (!this.state.started) {
      this.startConversation();
    }

    this.el.input.focus();
  };

  GlobalConsultChatbot.prototype.minimize = function minimize() {
    this.state.opened = false;
    this.el.panel.hidden = true;
    this.el.launcher.setAttribute("aria-expanded", "false");
    this.track("conversation_closed", { mode: "minimize" });
  };

  GlobalConsultChatbot.prototype.close = function close() {
    this.minimize();
    this.track("conversation_closed", { mode: "close" });
  };

  GlobalConsultChatbot.prototype.showTyping = function showTyping() {
    const row = createNode("div", "gc-row gc-row-bot gc-typing");
    row.innerHTML = `<span>${this.t("ui.typing")}</span>`;
    this.el.messages.appendChild(row);
    this.el.messages.scrollTop = this.el.messages.scrollHeight;
    return row;
  };

  GlobalConsultChatbot.prototype.bot = function bot(text, chips) {
    const row = createNode("div", "gc-row gc-row-bot");
    const bubble = createNode("div", "gc-bubble gc-bubble-bot");
    bubble.textContent = text;
    row.appendChild(bubble);

    if (chips && chips.length) {
      const wrap = createNode("div", "gc-chip-wrap");
      chips.forEach((chip) => {
        const b = createNode("button", "gc-chip", {
          type: "button",
          "data-chip-type": chip.type,
          "data-chip-value": chip.value,
          "data-chip-label": chip.label,
        });
        b.textContent = chip.label;
        wrap.appendChild(b);
      });
      row.appendChild(wrap);
    }

    this.el.messages.appendChild(row);
    this.el.messages.scrollTop = this.el.messages.scrollHeight;
  };

  GlobalConsultChatbot.prototype.user = function user(text) {
    const row = createNode("div", "gc-row gc-row-user");
    const bubble = createNode("div", "gc-bubble gc-bubble-user");
    bubble.textContent = text;
    row.appendChild(bubble);
    this.el.messages.appendChild(row);
    this.el.messages.scrollTop = this.el.messages.scrollHeight;
  };

  GlobalConsultChatbot.prototype.botAsync = async function botAsync(text, chips) {
    const typing = this.showTyping();
    await new Promise((r) => setTimeout(r, 250));
    typing.remove();
    this.bot(text, chips);
  };

  GlobalConsultChatbot.prototype.startConversation = async function startConversation() {
    this.state.started = true;
    await this.botAsync(this.t("welcome.hello"));

    await this.askIntent();
  };

  GlobalConsultChatbot.prototype.askIntent = async function askIntent() {
    this.state.flowStep = "ask_intent";
    const chips = cfg.quickReplies.intents.map((intent) => ({
      type: "intent",
      value: intent,
      label: this.t(`intents.${intent}`) || intent,
    }));
    await this.botAsync(this.t("welcome.intentAsk"), chips);
  };

  GlobalConsultChatbot.prototype.handleChip = function handleChip(type, value, label) {
    this.user(label || value);

    if (type === "language") {
      this.setLanguage(value);
      return;
    }

    if (type === "intent") {
      this.processIntent(value);
      return;
    }

    if (type === "objection") {
      this.processObjection(value);
      return;
    }

    if (type === "company_exists") {
      this.lead.companyExists = value === "yes";
      this.askCountry();
      return;
    }

    if (type === "urgency") {
      this.lead.urgency = value;
      this.askMeetingPreference();
      return;
    }

    if (type === "meeting_pref") {
      this.lead.meetingPreference = value;
      this.lead.officePreference = value;
      this.askShortDescription();
      return;
    }

    if (type === "skip_desc") {
      this.lead.shortDescription = "";
      this.summarizeAndOffer();
      return;
    }

    if (type === "office") {
      this.lead.selectedOffice = value;
      this.offerSlots(true);
      return;
    }

    if (type === "slot") {
      const slot = this.state.slotMap[value];
      if (!slot) {
        this.bot(this.t("validation.slot"));
        return;
      }
      this.lead.selectedSlot = slot;
      this.track("slot_selected", { slotId: slot.id, iso: slot.iso });
      this.askName();
      return;
    }

    if (type === "more_slots") {
      this.offerSlots(false);
      return;
    }

    if (type === "consent") {
      this.lead.consentGiven = value === "yes";
      if (!this.lead.consentGiven) {
        this.bot(this.t("validation.consent"));
        this.requestCallback();
        return;
      }
      this.completeBooking();
    }
  };

  GlobalConsultChatbot.prototype.onUserInput = async function onUserInput() {
    const value = this.el.input.value.trim();
    if (!value) return;

    this.el.input.value = "";
    this.user(value);

    if (this.state.flowStep === "ask_intent") {
      const result = await api.detectIntent(value);
      this.processIntent(result.intent || "irrelevant");
      return;
    }

    if (this.state.flowStep === "ask_country") {
      this.lead.userCountry = value;
      this.askUrgency();
      return;
    }

    if (this.state.flowStep === "ask_description") {
      this.lead.shortDescription = value;
      this.summarizeAndOffer();
      return;
    }

    if (this.state.flowStep === "ask_name") {
      if (!value) {
        this.bot(this.t("validation.name"));
        return;
      }
      this.lead.name = value;
      this.askPhone();
      return;
    }

    if (this.state.flowStep === "ask_phone") {
      if (!isValidPhone(value)) {
        this.bot(this.t("validation.phone"));
        return;
      }
      this.lead.phone = value;
      this.askEmail();
      return;
    }

    if (this.state.flowStep === "ask_email") {
      if (!isValidEmail(value)) {
        this.bot(this.t("validation.email"));
        return;
      }
      this.lead.email = value;
      this.askConsent();
      return;
    }

    if (this.state.flowStep === "callback_time") {
      this.lead.notes = `Callback preferred: ${value}`;
      await this.sendLead("callback_requested");
      this.bot(this.t("responses.callbackRequested"));
      this.state.flowStep = "idle";
      return;
    }

    if (this.state.flowStep === "ask_handoff_note") {
      this.lead.notes = value;
      await this.handoffHuman("free_text");
      return;
    }

    this.bot(this.t("welcome.intentAsk"));
  };

  GlobalConsultChatbot.prototype.setLanguage = function setLanguage(lang) {
    this.lang = ["bg", "en", "ru", "uk"].includes(lang) ? lang : "bg";
    this.dict = i18n[this.lang] || i18n.bg;
    this.lead.language = this.lang;
    this.track("language_selected", { lang: this.lang });
    this.askIntent();
  };

  GlobalConsultChatbot.prototype.processIntent = async function processIntent(intent) {
    const finalIntent = intent || "irrelevant";
    this.lead.intentCategory = finalIntent;
    this.lead.serviceCategory = finalIntent;
    this.track("intent_selected", { intent: finalIntent });

    if (nonSalesIntents.has(finalIntent)) {
      await this.routeNonSales(finalIntent);
      return;
    }

    if (!salesIntents.has(finalIntent)) {
      this.lead.leadStage = "invalid";
      await this.botAsync(this.t("responses.irrelevantClose"));
      return;
    }

    this.lead.leadStage = "warm";
    this.track("qualification_started", { leadStage: this.lead.leadStage });
    this.askCompanyExists();
  };

  GlobalConsultChatbot.prototype.routeNonSales = async function routeNonSales(intent) {
    this.lead.leadStage = "not_sales";

    if (intent === "existing_client_support") {
      await this.botAsync(`${this.t("responses.supportRoute")} ${cfg.supportRoutes.existing_client_support}`);
      return;
    }
    if (intent === "careers") {
      await this.botAsync(`${this.t("responses.careersRoute")} ${cfg.supportRoutes.careers}`);
      return;
    }
    if (intent === "partnership") {
      await this.botAsync(`${this.t("responses.partnershipRoute")} ${cfg.supportRoutes.partnership}`);
      return;
    }

    await this.botAsync(this.t("responses.irrelevantClose"));
  };

  GlobalConsultChatbot.prototype.askCompanyExists = async function askCompanyExists() {
    this.state.flowStep = "ask_company_exists";
    await this.botAsync(this.t("prompts.companyExists"), [
      { type: "company_exists", value: "yes", label: this.t("chips.yes") },
      { type: "company_exists", value: "no", label: this.t("chips.no") },
    ]);
  };

  GlobalConsultChatbot.prototype.askCountry = async function askCountry() {
    this.state.flowStep = "ask_country";
    await this.botAsync(this.t("prompts.country"));
  };

  GlobalConsultChatbot.prototype.askUrgency = async function askUrgency() {
    this.state.flowStep = "ask_urgency";
    await this.botAsync(this.t("prompts.urgency"), [
      { type: "urgency", value: "today_tomorrow", label: this.t("chips.urgent") },
      { type: "urgency", value: "this_week", label: this.t("chips.thisWeek") },
      { type: "urgency", value: "this_month", label: this.t("chips.thisMonth") },
      { type: "urgency", value: "exploring", label: this.t("chips.justResearch") },
    ]);
  };

  GlobalConsultChatbot.prototype.askMeetingPreference = async function askMeetingPreference() {
    this.state.flowStep = "ask_meeting_pref";
    await this.botAsync(this.t("prompts.meetingPreference"), [
      { type: "meeting_pref", value: "office", label: this.t("chips.office") },
      { type: "meeting_pref", value: "online", label: this.t("chips.online") },
    ]);
  };

  GlobalConsultChatbot.prototype.askShortDescription = async function askShortDescription() {
    this.state.flowStep = "ask_description";
    await this.botAsync(this.t("prompts.shortDescription"), [{ type: "skip_desc", value: "skip", label: this.t("ui.skip") }]);
  };

  GlobalConsultChatbot.prototype.summarizeAndOffer = async function summarizeAndOffer() {
    const serviceLabel = this.t(`intents.${this.lead.intentCategory}`) || this.lead.intentCategory;
    await this.botAsync(`${this.t("responses.summaryPrefix")} ${serviceLabel}: ${this.t("responses.summarySuffix")}`);

    this.lead.leadScore = await api.scoreLead(this.lead);

    if (this.lead.leadScore >= cfg.leadScoring.thresholds.high) {
      this.lead.leadStage = "hot";
      await this.botAsync(this.t("responses.bookingOfferHigh"));
      this.offerBooking();
    } else if (this.lead.leadScore >= cfg.leadScoring.thresholds.medium) {
      this.lead.leadStage = "warm";
      await this.botAsync(this.t("responses.bookingOfferMid"));
      this.offerBooking();
    } else {
      this.lead.leadStage = "warm";
      await this.botAsync(this.t("responses.bookingOfferLow"));
      this.requestCallback();
    }

    this.showObjectionOptions();
    this.showSticky(true);
  };

  GlobalConsultChatbot.prototype.showObjectionOptions = function showObjectionOptions() {
    const chips = cfg.quickReplies.objections.slice(0, 5).map((k) => ({
      type: "objection",
      value: k,
      label: this.t(`objections.${k}.label`) || k,
    }));
    this.bot("Any concern before we continue?", chips);
  };

  GlobalConsultChatbot.prototype.processObjection = async function processObjection(key) {
    const text = this.t(`objections.${key}.reply`);
    const soft = this.t(`objections.${key}.soft`);
    this.lead.objectionsSeen.push(key);
    this.track("objection_detected", { objection: key });
    await this.botAsync(text || "Understood.");

    if (soft === "callback") {
      this.requestCallback();
      return;
    }

    if (soft === "nurture") {
      this.lead.leadStage = "nurture_later";
      await this.sendLead("nurture_later");
      await this.botAsync(this.t("responses.nurtureLater"));
      return;
    }

    if (soft === "handoff") {
      await this.handoffHuman("objection");
      return;
    }

    if (soft === "book_short" || soft === "book_online" || soft === "low_pressure") {
      this.offerBooking();
      return;
    }
  };

  GlobalConsultChatbot.prototype.offerBooking = async function offerBooking() {
    this.track("booking_offered", { score: this.lead.leadScore });
    this.state.flowStep = "choose_office";
    const chips = cfg.offices.map((o) => ({ type: "office", value: o.id, label: o.label }));
    await this.botAsync(this.t("prompts.chooseOffice"), chips);
  };

  GlobalConsultChatbot.prototype.offerSlots = async function offerSlots(resetOffset) {
    if (!this.lead.selectedOffice) {
      this.bot(this.t("prompts.chooseOffice"));
      return;
    }

    if (resetOffset) this.state.slotOffset = 0;

    const amount = resetOffset ? cfg.slotSettings.suggestionsInitial : cfg.slotSettings.suggestionsMore;
    const slots = await api.getSuggestedSlots({
      officeId: this.lead.selectedOffice,
      count: amount,
      offset: this.state.slotOffset,
    });

    const chips = slots.map((s) => {
      this.state.slotMap[s.id] = s;
      return { type: "slot", value: s.id, label: s.label };
    });

    if (cfg.featureFlags.allowShowMoreSlots) {
      chips.push({ type: "more_slots", value: "more", label: this.t("ui.showMoreSlots") });
    }

    this.state.slotOffset += amount;
    this.state.flowStep = "choose_slot";
    await this.botAsync(this.t("prompts.chooseSlot"), chips);
  };

  GlobalConsultChatbot.prototype.askName = async function askName() {
    this.state.flowStep = "ask_name";
    await this.botAsync(this.t("prompts.askName"));
  };

  GlobalConsultChatbot.prototype.askPhone = async function askPhone() {
    this.state.flowStep = "ask_phone";
    await this.botAsync(this.t("prompts.askPhone"));
  };

  GlobalConsultChatbot.prototype.askEmail = async function askEmail() {
    this.state.flowStep = "ask_email";
    await this.botAsync(this.t("prompts.askEmail"));
  };

  GlobalConsultChatbot.prototype.askConsent = async function askConsent() {
    this.state.flowStep = "ask_consent";
    await this.botAsync(this.t("prompts.askConsent"), [
      { type: "consent", value: "yes", label: this.t("chips.consentYes") },
      { type: "consent", value: "no", label: this.t("chips.consentNo") },
    ]);
  };

  GlobalConsultChatbot.prototype.completeBooking = async function completeBooking() {
    if (!this.lead.selectedSlot || !this.lead.name || !this.lead.phone || !this.lead.email) {
      this.bot(this.t("validation.slot"));
      return;
    }

    const booking = await api.createBooking({ lead: this.lead, slot: this.lead.selectedSlot });
    if (!booking.success) {
      this.bot("Booking failed. Please try again.");
      return;
    }

    this.lead.leadStage = "booked";
    this.track("booking_confirmed", { bookingId: booking.bookingId });

    await this.sendLead("booked", booking.bookingId);

    const office = cfg.offices.find((o) => o.id === this.lead.selectedOffice);
    await this.botAsync(`${this.t("responses.bookingConfirmed")}\n${this.lead.selectedSlot.label}\n${office ? `${office.label}, ${office.address}` : ""}`);
    await this.botAsync(this.t("responses.bookingNext"));
    this.showSticky(false);
    this.state.flowStep = "idle";
  };

  GlobalConsultChatbot.prototype.sendLead = async function sendLead(stage, bookingId) {
    this.lead.leadStage = stage;
    const payload = buildPayload(this.lead);
    if (bookingId) payload.booking.bookingId = bookingId;
    await api.sendLeadWebhook(payload);
  };

  GlobalConsultChatbot.prototype.requestCallback = async function requestCallback() {
    this.lead.leadStage = "callback_requested";
    this.track("callback_requested", { stage: this.lead.leadStage });
    this.state.flowStep = "callback_time";
    await this.botAsync(this.t("prompts.callbackTime"));
  };

  GlobalConsultChatbot.prototype.handoffHuman = async function handoffHuman(source) {
    this.lead.handoffRequested = true;
    this.lead.leadStage = "callback_requested";
    this.track("handoff_requested", { source });

    const payload = buildPayload(this.lead);
    payload.handoff = { source, reason: "user_requested_human" };

    if (cfg.featureFlags.enableManagerNotify) {
      await api.notifyManager(payload);
    }

    await this.botAsync(this.t("responses.handoffDone"));
  };

  GlobalConsultChatbot.prototype.showSticky = function showSticky(visible) {
    if (!this.el.sticky) return;
    this.el.sticky.hidden = !visible;
  };

  function init() {
    if (global.__GC_CHATBOT_INSTANCE__) return global.__GC_CHATBOT_INSTANCE__;
    const bot = new GlobalConsultChatbot();
    bot.render();
    global.__GC_CHATBOT_INSTANCE__ = bot;
    return bot;
  }

  global.GlobalConsultChatbot = { init };
})(window);
