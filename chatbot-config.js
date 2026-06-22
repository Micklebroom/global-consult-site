(function initGlobalConsultChatbotConfig(global) {
  const GC_CHATBOT_CONFIG = {
    brand: {
      name: "Global Consult",
      assistantName: "Global Consult AI Assistant",
    },
    offices: [
      {
        id: "plovdiv",
        label: "Plovdiv Office",
        address: "REPLACE_ME: 4000 Plovdiv, Bulgaria, central business district",
      },
      {
        id: "sofia",
        label: "Sofia Office",
        address: "REPLACE_ME: 1000 Sofia, Bulgaria, business center",
      },
    ],
    services: [
      { id: "company_registration", label: "Company registration" },
      { id: "accounting", label: "Accounting services" },
      { id: "tax_consulting", label: "Tax consulting" },
      { id: "vat", label: "VAT support" },
      { id: "legal_support", label: "Legal / corporate support" },
      { id: "international_business", label: "International business support" },
    ],
    intentMap: {
      company_registration: ["register", "company", "firm", "еоод", "ооо", "registration", "startup"],
      accounting: ["accounting", "bookkeeping", "счетов", "бух", "payroll"],
      tax_consulting: ["tax", "данък", "налог", "tax planning"],
      vat: ["vat", "dds", "ддс", "value added"],
      legal_support: ["legal", "law", "юрид", "contract", "corporate"],
      international_business: ["international", "eu", "нерезидент", "foreign", "cross-border"],
      existing_client_support: ["existing client", "support", "already client", "current client"],
      partnership: ["partner", "partnership", "affiliate", "collaboration"],
      careers: ["career", "job", "vacancy", "работа"],
      irrelevant: ["weather", "joke", "random"],
    },
    leadScoring: {
      thresholds: {
        low: 0,
        medium: 45,
        high: 75,
      },
      weights: {
        intentClarity: 20,
        businessRelevance: 20,
        urgency: 15,
        willingnessToMeet: 20,
        contactCompletion: 15,
        officeReadiness: 10,
      },
    },
    slotSettings: {
      defaultDaysAhead: 14,
      suggestionsInitial: 3,
      suggestionsMore: 6,
      businessHours: { start: 10, end: 18 },
      slotDurationMinutes: 45,
    },
    webhookUrls: {
      lead: "REPLACE_ME_WEBHOOK_LEAD",
      booking: "REPLACE_ME_WEBHOOK_BOOKING",
      managerNotify: "REPLACE_ME_WEBHOOK_MANAGER",
    },
    quickReplies: {
      intents: [
        "company_registration",
        "accounting",
        "tax_consulting",
        "vat",
        "legal_support",
        "international_business",
      ],
      objections: [
        "not_interested",
        "too_expensive",
        "just_browsing",
        "need_to_think",
        "already_have_accountant",
        "dont_trust_chatbots",
        "dont_want_to_leave_contacts",
        "dont_want_office_visit",
        "not_now",
        "tried_before_didnt_work",
      ],
    },
    featureFlags: {
      allowOnlineConsultation: true,
      allowShowMoreSlots: true,
      enableSessionUrlFallback: true,
      enableLeadScoring: true,
      enableManagerNotify: true,
      enableEventConsoleLog: true,
    },
    supportRoutes: {
      existing_client_support: "/bg/contacts",
      careers: "/bg/about",
      partnership: "/bg/contacts",
    },
    external: {
      perplexityRiskLink: "https://www.perplexity.ai/computer/a/fcf35fa9-e6a6-419f-8ce5-e08b4939c8c4",
      whatsapp: "https://wa.me/359899454998",
      telegram: "https://t.me/globalconsulting",
    },
  };

  global.GC_CHATBOT_CONFIG = GC_CHATBOT_CONFIG;
})(window);
