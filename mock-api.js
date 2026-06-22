(function initGlobalConsultChatbotMockApi(global) {
  const cfg = global.GC_CHATBOT_CONFIG;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const uid = (prefix) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

  function normalizeText(input) {
    return String(input || "").toLowerCase().trim();
  }

  async function detectIntent(text) {
    await wait(300);
    const sample = normalizeText(text);
    let intent = "irrelevant";

    Object.entries(cfg.intentMap).forEach(([key, words]) => {
      if (intent !== "irrelevant") return;
      if (words.some((w) => sample.includes(w))) intent = key;
    });

    return {
      intent,
      confidence: intent === "irrelevant" ? 0.42 : 0.89,
    };
  }

  async function checkAvailability({ officeId, rangeDays }) {
    await wait(380);
    const now = new Date();
    const days = rangeDays || cfg.slotSettings.defaultDaysAhead;
    const slots = [];

    for (let i = 1; i <= days; i += 1) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const weekday = d.getDay();
      if (weekday === 0 || weekday === 6) continue;

      [11, 13, 16].forEach((hour) => {
        const s = new Date(d);
        s.setHours(hour, 0, 0, 0);
        slots.push({
          id: uid("slot"),
          officeId,
          iso: s.toISOString(),
          label: `${s.toLocaleDateString()} · ${String(hour).padStart(2, "0")}:00`,
        });
      });
    }

    return { available: true, slots };
  }

  async function getSuggestedSlots({ officeId, count = 3, offset = 0 }) {
    const availability = await checkAvailability({ officeId, rangeDays: 21 });
    return availability.slots.slice(offset, offset + count);
  }

  async function scoreLead(lead) {
    await wait(120);
    const w = cfg.leadScoring.weights;
    let score = 0;

    const salesIntents = [
      "company_registration",
      "accounting",
      "tax_consulting",
      "vat",
      "legal_support",
      "international_business",
    ];

    if (salesIntents.includes(lead.intentCategory)) score += w.businessRelevance;
    if (lead.intentCategory && lead.intentCategory !== "irrelevant") score += w.intentClarity;
    if (["today_tomorrow", "this_week"].includes(lead.urgency)) score += w.urgency;
    if (lead.meetingPreference === "office") score += w.willingnessToMeet;
    if (lead.name && lead.phone && lead.email) score += w.contactCompletion;
    if (lead.selectedOffice) score += w.officeReadiness;

    return Math.min(100, score);
  }

  async function createBooking({ lead, slot }) {
    await wait(450);
    return {
      success: true,
      bookingId: uid("booking"),
      createdAt: new Date().toISOString(),
      slot,
      leadId: lead.leadId,
    };
  }

  async function sendLeadWebhook(payload) {
    await wait(260);
    return {
      ok: true,
      endpoint: cfg.webhookUrls.lead,
      traceId: uid("leadhook"),
      payload,
    };
  }

  async function notifyManager(payload) {
    await wait(240);
    return {
      ok: true,
      endpoint: cfg.webhookUrls.managerNotify,
      traceId: uid("notify"),
      payload,
    };
  }

  global.GC_CHATBOT_API = {
    detectIntent,
    checkAvailability,
    createBooking,
    sendLeadWebhook,
    notifyManager,
    scoreLead,
    getSuggestedSlots,
  };
})(window);
