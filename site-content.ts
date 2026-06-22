export const languages = ["bg", "en", "ru", "uk"] as const;

export type SiteLang = (typeof languages)[number];

export const isLang = (value: string): value is SiteLang =>
  languages.includes(value as SiteLang);

export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://kantora.eu";

type Dictionary = {
  siteName: string;
  tagline: string;
  consultation: string;
  applyNow: string;
  nav: {
    home: string;
    services: string;
    about: string;
    team: string;
    cases: string;
    testimonials: string;
    faq: string;
    blog: string;
    contacts: string;
  };
  hero: {
    title: string;
    subtitle: string;
    points: string[];
  };
  contactForm: {
    title: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    budget: string;
    message: string;
    consent: string;
    send: string;
  };
  labels: {
    wa: string;
    tg: string;
    meeting: string;
    calculator: string;
    languageSwitcher: string;
    ctaTitle: string;
    ctaText: string;
  };
};

export const dictionaries: Record<SiteLang, Dictionary> = {
  bg: {
    siteName: "Global Consulting",
    tagline: "Регистрация на фирми, счетоводство и данъчно консултиране в България и ЕС",
    consultation: "Безплатна първа консултация",
    applyNow: "Изпрати запитване",
    nav: {
      home: "Начало",
      services: "Услуги",
      about: "За нас",
      team: "Екип",
      cases: "Казуси",
      testimonials: "Отзиви",
      faq: "FAQ",
      blog: "Блог",
      contacts: "Контакти",
    },
    hero: {
      title: "SEO-first консултантска платформа за международен бизнес в България",
      subtitle:
        "Помагаме на предприемачи, инвеститори и компании да стартират, структурират и развиват бизнес с пълно правно, данъчно и счетоводно покритие.",
      points: [
        "Регистрация на фирма за 3–7 работни дни",
        "Експертно счетоводно обслужване за местни и чуждестранни компании",
        "Данъчна оптимизация, VAT и международно структуриране",
      ],
    },
    contactForm: {
      title: "Заявка за консултация",
      name: "Име и фамилия",
      email: "Имейл",
      phone: "Телефон",
      service: "Интересуваща услуга",
      budget: "Ориентировъчен бюджет",
      message: "Описание на казуса",
      consent: "Съгласен/на съм с обработката на лични данни",
      send: "Изпрати",
    },
    labels: {
      wa: "WhatsApp",
      tg: "Telegram",
      meeting: "Онлайн среща",
      calculator: "Калкулатор цена",
      languageSwitcher: "Език",
      ctaTitle: "Готови ли сте да стартирате?",
      ctaText:
        "Получете индивидуален план за регистрация, счетоводство и данъчна рамка за вашия бизнес модел.",
    },
  },
  en: {
    siteName: "Global Consulting",
    tagline: "Business setup, accounting and tax advisory in Bulgaria and the EU",
    consultation: "Free initial consultation",
    applyNow: "Send request",
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      team: "Team",
      cases: "Cases",
      testimonials: "Testimonials",
      faq: "FAQ",
      blog: "Blog",
      contacts: "Contacts",
    },
    hero: {
      title: "SEO-first advisory platform for international business in Bulgaria",
      subtitle:
        "We support founders, investors, and scaling companies with legal, tax, and accounting execution.",
      points: [
        "Company registration in 3–7 business days",
        "Accounting for local and foreign-owned entities",
        "Tax structuring, VAT and cross-border advisory",
      ],
    },
    contactForm: {
      title: "Consultation request",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      service: "Service needed",
      budget: "Estimated budget",
      message: "Case description",
      consent: "I agree to personal data processing",
      send: "Submit",
    },
    labels: {
      wa: "WhatsApp",
      tg: "Telegram",
      meeting: "Online meeting",
      calculator: "Price calculator",
      languageSwitcher: "Language",
      ctaTitle: "Ready to launch?",
      ctaText:
        "Get a tailored action plan for incorporation, accounting and tax framework in Bulgaria.",
    },
  },
  ru: {
    siteName: "Global Consulting",
    tagline: "Регистрация компаний, бухгалтерия и налоговый консалтинг в Болгарии и ЕС",
    consultation: "Бесплатная первичная консультация",
    applyNow: "Отправить заявку",
    nav: {
      home: "Главная",
      services: "Услуги",
      about: "О нас",
      team: "Команда",
      cases: "Кейсы",
      testimonials: "Отзывы",
      faq: "FAQ",
      blog: "Блог",
      contacts: "Контакты",
    },
    hero: {
      title: "SEO-first платформа консалтинга для международного бизнеса в Болгарии",
      subtitle:
        "Сопровождаем предпринимателей и инвесторов в запуске, учете и налоговой модели бизнеса.",
      points: [
        "Регистрация компании за 3–7 рабочих дней",
        "Бухгалтерское обслуживание для резидентов и нерезидентов",
        "Налоговое планирование, VAT и международная структура",
      ],
    },
    contactForm: {
      title: "Заявка на консультацию",
      name: "Имя и фамилия",
      email: "Email",
      phone: "Телефон",
      service: "Интересующая услуга",
      budget: "Ориентировочный бюджет",
      message: "Описание задачи",
      consent: "Согласен(а) на обработку персональных данных",
      send: "Отправить",
    },
    labels: {
      wa: "WhatsApp",
      tg: "Telegram",
      meeting: "Онлайн-встреча",
      calculator: "Калькулятор стоимости",
      languageSwitcher: "Язык",
      ctaTitle: "Готовы начать?",
      ctaText:
        "Получите персональный план регистрации, бухгалтерии и налоговой модели под ваш формат бизнеса.",
    },
  },
  uk: {
    siteName: "Global Consulting",
    tagline: "Реєстрація бізнесу, бухгалтерія та податковий супровід у Болгарії та ЄС",
    consultation: "Безкоштовна первинна консультація",
    applyNow: "Надіслати заявку",
    nav: {
      home: "Головна",
      services: "Послуги",
      about: "Про нас",
      team: "Команда",
      cases: "Кейси",
      testimonials: "Відгуки",
      faq: "FAQ",
      blog: "Блог",
      contacts: "Контакти",
    },
    hero: {
      title: "SEO-first консалтингова платформа для міжнародного бізнесу в Болгарії",
      subtitle:
        "Допомагаємо підприємцям та інвесторам запускати й масштабувати бізнес із юридичним, податковим і бухгалтерським супроводом.",
      points: [
        "Реєстрація компанії за 3–7 робочих днів",
        "Бухгалтерія для місцевих і іноземних компаній",
        "Податкове структурування, VAT і міжнародні операції",
      ],
    },
    contactForm: {
      title: "Запит на консультацію",
      name: "Ім'я та прізвище",
      email: "Email",
      phone: "Телефон",
      service: "Послуга",
      budget: "Орієнтовний бюджет",
      message: "Опис запиту",
      consent: "Погоджуюсь на обробку персональних даних",
      send: "Надіслати",
    },
    labels: {
      wa: "WhatsApp",
      tg: "Telegram",
      meeting: "Онлайн-зустріч",
      calculator: "Калькулятор вартості",
      languageSwitcher: "Мова",
      ctaTitle: "Готові стартувати?",
      ctaText:
        "Отримайте персональний план запуску компанії, бухгалтерії та податкової моделі.",
    },
  },
};

export const serviceSlugs = [
  "company-registration",
  "accounting-services",
  "tax-consulting",
  "legal-support",
  "international-business",
  "company-liquidation",
  "virtual-office",
  "investor-support",
] as const;

export const serviceTitles: Record<(typeof serviceSlugs)[number], string> = {
  "company-registration": "Регистрация на фирма",
  "accounting-services": "Счетоводни услуги",
  "tax-consulting": "Данъчно консултиране",
  "legal-support": "Правно обслужване",
  "international-business": "Международен бизнес",
  "company-liquidation": "Ликвидация на дружества",
  "virtual-office": "Виртуален офис",
  "investor-support": "Съпровождане на инвеститори",
};

export const landingSlugs = [
  "registraciya-firma-bulgaria",
  "open-company-eu",
  "accounting-for-foreigners",
  "tax-consultant-bulgaria",
  "business-support-bulgaria",
  "vat-registration-bulgaria",
  "accounting-outsourcing",
] as const;

export const blogTopics = [
  "Как да отворите компания в България",
  "Регистрация на Sp. z o.o.: стъпка по стъпка",
  "Данъци за чуждестранни предприемачи",
  "VAT регистрация в България",
  "Българско счетоводство за нерезиденти",
  "Как да изберете правна форма на бизнес",
  "Грешки при регистрация на фирма",
  "Откриване на клон на чужда компания",
  "Цена на счетоводство в България",
  "Дистанционно управление на бизнес в ЕС",
  "Данъчни облекчения за компании",
  "Назначаване на управител: правни аспекти",
  "Работа с български банки",
  "Корпоративна сметка за нерезидент",
  "AML изисквания за нов бизнес",
  "KRS регистрация: практическо ръководство",
  "CEIDG или Sp. z o.o. — кое е по-добре",
  "Бизнес имиграция чрез инвестиции",
  "Бизнес план за пазар в ЕС",
  "Подготовка за данъчни проверки",
  "Регистрация по OSS/IOSS",
  "Трансферно ценообразуване за МСП",
  "Как да структурирате холдинг в ЕС",
  "Трудови договори за чужденци",
  "ДДС при услуги в ЕС",
  "Как да избегнете санкции от НАП",
  "Оптимизация на payroll процесите",
  "Финансов контрол за стартиращи компании",
  "Кога е нужна външна CFO услуга",
  "Due diligence преди придобиване",
  "Сливане и придобиване в България",
  "Лицензирани дейности: какво да знаете",
  "Фирма за eCommerce в ЕС",
  "Маркировка и регулации за продукти",
  "IP защита за технологични фирми",
  "Счетоводство за SaaS бизнес",
  "Данъци върху дивиденти за нерезиденти",
  "Преобразуване на ЕООД в ООД",
  "Възстановяване на ДДС от ЕС",
  "Виртуален офис: ползи и ограничения",
  "Комплаянс календар за управители",
  "Чести счетоводни грешки в МСП",
  "Финансиране по европейски програми",
  "Подготовка за банково финансиране",
  "Крипто активи и корпоративно отчитане",
  "Дистанционен onboarding на служители",
  "Дигитален подпис и документооборот",
  "Изход от бизнес: ликвидация или продажба",
  "Контрол на паричния поток",
  "Как да изградите данъчно устойчива компания",
];

export const pageSections = {
  home: [
    "Global Consulting изгражда SEO-first консултантска екосистема за фирми, които стартират или разширяват дейност в България и Европейския съюз. Нашият подход комбинира правно структуриране, счетоводно обслужване, данъчна рамка и оперативна поддръжка в единен модел с ясни KPI за собственици и финансови мениджъри.",
    "Работим с предприемачи, малки и средни компании, технологични стартиращи екипи и международни инвеститори. Оптимизираме времето за регистрация, ограничаваме регулаторния риск и създаваме прозрачни процеси за отчетност. Така управителите получават не просто услуга, а контролен панел за бизнес решения.",
    "Сайтът е структуриран за висока видимост в класическо SEO и AI Search среди: Google AI Overviews, ChatGPT Search, Gemini, Perplexity и Copilot. Във всяка ключова страница предоставяме директни отговори, сравнителни блокове, често задавани въпроси и реални бизнес казуси.",
  ],
  about: [
    "Global Consulting е мултидисциплинарен екип от счетоводители, юристи и данъчни консултанти. От 10+ години подпомагаме B2B компании в създаването на устойчива правна и финансова структура.",
    "Комбинираме локално знание за българската регулаторна рамка с международна практика за компании, които управляват операции в повече от една държава.",
  ],
};

export const faqItems = [
  {
    q: "Колко време отнема регистрацията на компания в България?",
    a: "Обикновено между 3 и 7 работни дни в зависимост от готовността на документите и банковата процедура.",
  },
  {
    q: "Може ли нерезидент да бъде собственик на българска фирма?",
    a: "Да. Нерезиденти могат да притежават 100% от капитала, при спазване на процедурите по идентификация и AML.",
  },
  {
    q: "Предлагате ли пълен аутсорсинг на счетоводство?",
    a: "Да, включително текущо осчетоводяване, payroll, ДДС декларации, годишно приключване и управленски отчети.",
  },
  {
    q: "Мога ли да управлявам процеса дистанционно?",
    a: "Да. Поддържаме дистанционен onboarding, електронен подпис и цифров документооборот.",
  },
];

export const caseStudies = [
  {
    title: "FinTech стартъп от Полша",
    result: "Регистрация + VAT + банкова инфраструктура за 14 дни.",
  },
  {
    title: "eCommerce група с 3 пазара",
    result: "Оптимизация на ДДС потоци и намаляване на административните разходи с 23%.",
  },
  {
    title: "IT компания с международен екип",
    result: "Въвеждане на комбиниран модел payroll и договори за 5 юрисдикции.",
  },
];

export const reviews = [
  {
    author: "M. Ivanov, SaaS Founder",
    quote: "Получихме не само регистрация, а ясна финансова рамка за следващите 18 месеца.",
  },
  {
    author: "A. Kowalski, Investor",
    quote: "Екипът управлява целия процес дистанционно и с отлична прозрачност.",
  },
  {
    author: "E. Petrova, COO",
    quote: "Най-силно впечатление ни направи качеството на данъчните сценарии и скоростта на изпълнение.",
  },
];
