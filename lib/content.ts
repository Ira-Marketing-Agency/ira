export type Locale = "fa" | "en";

/** A piece of text inside a display line. `accent` marks the one word/phrase that turns brass. */
export interface TitleSegment {
  text: string;
  accent?: boolean;
}

export type TitleLine = TitleSegment[];
export type DisplayTitle = TitleLine[];

export interface StatementSegment {
  text: string;
  emphasis?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: "brand-strategy" | "digital-marketing" | "digital-experiences" | "social-content";
  index: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
}

export interface ProjectStudy {
  challenge: string;
  idea: string;
  expression: string;
}

export interface Project {
  id: "arka" | "bagh" | "nun" | "ava";
  index: string;
  name: string;
  latinName: string;
  category: string;
  sector: string;
  summary: string;
  tags: string[];
  palette: string[];
  study: ProjectStudy;
}

export type PrincipleGlyph = "compass" | "target" | "connect" | "horizon";

export interface Principle {
  id: string;
  index: string;
  title: string;
  text: string;
  glyph: PrincipleGlyph;
}

export interface SiteContent {
  locale: Locale;
  dir: "rtl" | "ltr";
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
  };
  common: {
    skipToContent: string;
    switchTo: string;
    switchToShort: string;
    switchAria: string;
    switchLangAttr: string;
    currentShort: string;
  };
  header: {
    nav: NavItem[];
    cta: string;
    menuOpen: string;
    menuClose: string;
    menuTitle: string;
    menuContact: string;
    menuTagline: string;
  };
  hero: {
    index: string;
    metaStart: string;
    metaEnd: string;
    title: DisplayTitle;
    paragraph: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
    philosophy: [string, string];
    artworkCaption: string;
    artworkAlt: string;
    sealText: string;
    watermark: string;
  };
  manifesto: {
    index: string;
    label: string;
    statement: DisplayTitle;
    body: string;
    signature: string;
    footnote: string;
  };
  services: {
    index: string;
    label: string;
    title: string;
    intro: string;
    hint: string;
    items: ServiceItem[];
  };
  work: {
    index: string;
    label: string;
    title: string;
    intro: string;
    noticeLabel: string;
    notice: string;
    viewCta: string;
    conceptLabel: string;
    projects: Project[];
    dialog: {
      close: string;
      challenge: string;
      idea: string;
      expression: string;
      palette: string;
      services: string;
      ctaLead: string;
      cta: string;
    };
  };
  approach: {
    index: string;
    label: string;
    title: string;
    intro: string;
    outro: string;
    principles: Principle[];
  };
  about: {
    index: string;
    label: string;
    statement: StatementSegment[];
    body: string;
    valuesLabel: string;
    values: string[];
    quote: string;
    quoteTranslation: string;
    boardCaption: string;
    linkLabel: string;
  };
  contact: {
    index: string;
    label: string;
    kicker: string;
    title: DisplayTitle;
    body: string;
    rows: {
      whatsapp: string;
      email: string;
      phone: string;
    };
    whatsappCta: string;
    emailCta: string;
    whatsappMessage: string;
    socialLabel: string;
    note: string;
  };
  footer: {
    tagline: string;
    pagesTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    backToTop: string;
    languageLabel: string;
    credit: string;
    watermark: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
}

const fa: SiteContent = {
  locale: "fa",
  dir: "rtl",
  htmlLang: "fa-IR",
  ogLocale: "fa_IR",
  meta: {
    title: "ایرا | استودیو برند، خلاقیت و فناوری",
    description:
      "ایرا استودیوی برند، خلاقیت و فناوری است؛ استراتژی و هویت برند، بازاریابی دیجیتال، تجربه‌های دیجیتال و تولید محتوا برای برندهایی که می‌خواهند به یاد بمانند.",
    keywords: [
      "ایرا",
      "آژانس برندینگ",
      "هویت برند",
      "بازاریابی دیجیتال",
      "طراحی وب‌سایت",
      "مدیریت شبکه‌های اجتماعی",
      "استراتژی برند",
      "استودیو خلاق",
    ],
    ogAlt: "ایرا — اعتبار در سکوت، جسارت در خلاقیت",
  },
  common: {
    skipToContent: "رفتن به محتوای اصلی",
    switchTo: "English",
    switchToShort: "EN",
    switchAria: "تغییر زبان به انگلیسی",
    switchLangAttr: "en",
    currentShort: "فا",
  },
  header: {
    nav: [
      { id: "services", label: "خدمات", href: "#services" },
      { id: "work", label: "نمونه‌کارها", href: "#work" },
      { id: "approach", label: "رویکرد", href: "#approach" },
      { id: "about", label: "درباره", href: "#about" },
      { id: "contact", label: "تماس", href: "#contact" },
    ],
    cta: "شروع همکاری",
    menuOpen: "باز کردن منو",
    menuClose: "بستن منو",
    menuTitle: "منو",
    menuContact: "تماس مستقیم",
    menuTagline: "اعتبار در سکوت. جسارت در خلاقیت.",
  },
  hero: {
    index: "۰۱",
    metaStart: "ایرا — استودیو برند و خلاقیت",
    metaEnd: "استراتژی · هویت · دیجیتال",
    title: [
      [{ text: "برندهایی" }],
      [{ text: "برای " }, { text: "ماندن", accent: true }],
      [{ text: "ساخته می‌شوند." }],
    ],
    paragraph:
      "ما استراتژی، خلاقیت و فناوری را ترکیب می‌کنیم تا برندهایی بسازیم که فراتر از دیده شدن، در ذهن‌ها ماندگار شوند.",
    primaryCta: "شروع همکاری",
    secondaryCta: "مشاهدهٔ نمونه‌کارها",
    scroll: "اسکرول کنید",
    philosophy: ["اعتبار در سکوت", "جسارت در خلاقیت"],
    artworkCaption: "«طاق» — از مجموعهٔ هویت ایرا",
    artworkAlt: "اثر هنری طاق‌های تودرتو در طیف‌های سبز جنگلی با خطوط برنجی",
    sealText: "QUIET AUTHORITY • BOLD CREATIVITY • ",
    watermark: "ایرا",
  },
  manifesto: {
    index: "۰۲",
    label: "باور ما",
    statement: [
      [{ text: "خوب دیده شدن" }, { text: " کافی نیست." }],
      [{ text: "باید " }, { text: "به یاد ماند.", accent: true }],
    ],
    body: "ما برندها را برای یک لحظه نمی‌سازیم؛ برای سال‌ها می‌سازیم. جایی که استراتژی، طراحی و فناوری به یک زبان واحد می‌رسند و هر تصمیم، هویت را روشن‌تر می‌کند.",
    signature: "Quiet Authority. Bold Creativity.",
    footnote: "ایرا — منشور برند",
  },
  services: {
    index: "۰۳",
    label: "خدمات",
    title: "آنچه انجام می‌دهیم",
    intro:
      "چهار تخصص، یک نگاه واحد. هر پروژه از فهم درست مسئله شروع می‌شود و با اجرای دقیق به نتیجه می‌رسد.",
    hint: "برای دیدن جزئیات، هر خدمت را انتخاب کنید.",
    items: [
      {
        id: "brand-strategy",
        index: "۰۱",
        title: "استراتژی و هویت برند",
        short: "پایه‌های برند شما را محکم می‌سازیم.",
        description:
          "جایگاه برند، سیستم هویت بصری، شخصیت برند و استراتژی ارتباطی را تعریف می‌کنیم تا برند شما در هر نقطه از بازار، یک صدا و یک تصویر داشته باشد.",
        deliverables: ["پژوهش و جایگاه‌سازی", "سیستم هویت بصری", "راهنمای برند", "استراتژی ارتباطی"],
      },
      {
        id: "digital-marketing",
        index: "۰۲",
        title: "بازاریابی دیجیتال",
        short: "رشد را قابل اندازه‌گیری می‌کنیم.",
        description:
          "کمپین‌های دیجیتال، بازاریابی عملکردی و استراتژی‌های رشد را طراحی می‌کنیم تا مشتری درست را پیدا کنید، جذب کنید و نگه دارید.",
        deliverables: ["کمپین‌های دیجیتال", "بازاریابی عملکردی", "استراتژی رشد", "تحلیل و بهینه‌سازی"],
      },
      {
        id: "digital-experiences",
        index: "۰۳",
        title: "تجربه‌های دیجیتال",
        short: "وب‌سایت‌هایی که مثل برند شما فکر می‌کنند.",
        description:
          "وب‌سایت‌ها، محصولات دیجیتال و تجربه‌های کاربری را طراحی و توسعه می‌دهیم؛ از معماری اطلاعات تا آخرین پیکسل و خط کد.",
        deliverables: ["طراحی رابط و تجربهٔ کاربری", "توسعهٔ وب و اپلیکیشن", "طراحی محصول دیجیتال", "سیستم طراحی"],
      },
      {
        id: "social-content",
        index: "۰۴",
        title: "شبکه‌های اجتماعی و محتوا",
        short: "قصه‌ای که دنبال می‌شود.",
        description:
          "استراتژی محتوا، مدیریت شبکه‌های اجتماعی، کمپین‌های خلاقانه و روایت برند را به زبان مخاطب امروز اجرا می‌کنیم.",
        deliverables: ["استراتژی محتوا", "مدیریت شبکه‌های اجتماعی", "کمپین‌های خلاقانه", "روایت برند"],
      },
    ],
  },
  work: {
    index: "۰۴",
    label: "نمونه‌کارها",
    title: "کارهای منتخب",
    intro: "هر برند یک جهان است. این چهار مطالعهٔ مفهومی، نمونه‌ای از شیوهٔ فکر و اجرای ما هستند.",
    noticeLabel: "توجه",
    notice:
      "پروژه‌های این بخش «مطالعهٔ مفهومی» هستند؛ برای نمایش رویکرد ما ساخته شده‌اند و با نمونه‌کارهای واقعی جایگزین خواهند شد.",
    viewCta: "دیدن مطالعهٔ مفهومی",
    conceptLabel: "مطالعهٔ مفهومی",
    projects: [
      {
        id: "arka",
        index: "۰۱",
        name: "آرکا",
        latinName: "ARKA",
        category: "هویت برند",
        sector: "استودیو معماری",
        summary: "هویتی که از خودِ معماری الهام می‌گیرد؛ طاق، سایه و نظم هندسی در قالب یک سیستم برند.",
        tags: ["هویت برند", "استراتژی", "راهنمای بصری"],
        palette: ["#EFEADF", "#172A23", "#294238", "#AD9368"],
        study: {
          challenge:
            "استودیویی با کارهای دقیق و آرام به هویتی نیاز داشت که همین دقت را از نگاه اول منتقل کند.",
          idea:
            "طاق را از یک عنصر ساختمانی به نشانهٔ برند تبدیل کردیم؛ فرمی که در نشانه، شبکه‌بندی، صفحه‌بندی و حرکت تکرار می‌شود.",
          expression:
            "سبز جنگلی و کاغذ گرم، تایپوگرافی بزرگ و شبکه‌ای از خطوط راهنما؛ سیستمی منعطف که در هر اندازه آرام و مطمئن دیده می‌شود.",
        },
      },
      {
        id: "bagh",
        index: "۰۲",
        name: "باغ",
        latinName: "BĀGH",
        category: "تجربهٔ دیجیتال",
        sector: "خرده‌فروشی گیاهان",
        summary: "فروشگاهی که مثل قدم‌زدن در یک باغ مدرن است؛ آرام، بصری و سرشار از جزئیات.",
        tags: ["تجربهٔ کاربری", "طراحی وب", "فروشگاه آنلاین"],
        palette: ["#E9E5DB", "#294238", "#172A23", "#AD9368"],
        study: {
          challenge:
            "خرید آنلاین گیاه معمولاً خشک و کاتالوگی است؛ برند می‌خواست حس نگهداری از یک موجود زنده را منتقل کند.",
          idea:
            "تجربهٔ خرید را به بازدید از یک باغ هدایت‌شده تبدیل کردیم: مسیرهای آرام، راهنمای مراقبت شخصی‌سازی‌شده و روایتی که هر گیاه را همراهی می‌کند.",
          expression:
            "شبکه‌های نامتقارن، تصویرسازی گیاهی اختصاصی و ریتمی آهسته از حرکت؛ همه در خدمت تمرکز بر خودِ گیاه.",
        },
      },
      {
        id: "nun",
        index: "۰۳",
        name: "نون",
        latinName: "NŪN",
        category: "محتوا و کمپین",
        sector: "نان و قهوهٔ تخصصی",
        summary: "روایتی گرم از نان تازه و قهوه؛ برندی که هر روز صبح به خانه‌ها برمی‌گردد.",
        tags: ["استراتژی محتوا", "کمپین", "شبکه‌های اجتماعی"],
        palette: ["#F3F0E8", "#191A18", "#AD9368", "#172A23"],
        study: {
          challenge:
            "در بازار شلوغ نان و قهوه، تمایز نه در محصول، بلکه در حس تکراری هر روز صبح بود.",
          idea:
            "ستون محتوای «صبح نون» را ساختیم: مجموعه‌ای از روایت‌ها، دستورها و چهره‌های محله که هر روز با ریتمی ثابت منتشر می‌شود.",
          expression:
            "تایپوگرافی درشت فارسی، عکاسی گرم و پالت کاغذی با لهجهٔ برنجی؛ لحنی صمیمی اما دقیق و حرفه‌ای.",
        },
      },
      {
        id: "ava",
        index: "۰۴",
        name: "آوا",
        latinName: "AVA",
        category: "بازاریابی دیجیتال",
        sector: "پلتفرم صوتی",
        summary: "برند صوتی برای پلتفرمی که می‌خواهد شنیده شود؛ داده‌ای که به تجربه تبدیل می‌شود.",
        tags: ["کمپین عملکردی", "استراتژی رشد", "تحلیل داده"],
        palette: ["#172A23", "#294238", "#AD9368", "#F3F0E8"],
        study: {
          challenge: "پلتفرمی نوپا با محصولی خوب، اما صدایی نامشخص در بازاری پرسروصدا.",
          idea:
            "پیام برند را از «قابلیت‌ها» به «لحظه‌ها» بردیم؛ هر کمپین حول یک لحظهٔ شنیدنی ساخته شد و داده‌ها مسیر رشد را نشان دادند.",
          expression:
            "موج‌های هم‌مرکز و لایه‌های شفاف سبز و برنجی، تصویری از صدا ساختند که در هر قالب دیجیتال قابل استفاده است.",
        },
      },
    ],
    dialog: {
      close: "بستن",
      challenge: "مسئله",
      idea: "ایده",
      expression: "بیان",
      palette: "پالت",
      services: "خدمات",
      ctaLead: "شما هم چیزی شبیه این می‌خواهید؟",
      cta: "شروع گفت‌وگو",
    },
  },
  approach: {
    index: "۰۵",
    label: "رویکرد ما",
    title: "چرا ایرا؟",
    intro:
      "ما به جای شعارهای بزرگ، به چند اصل ساده پایبندیم؛ همان‌ها که کیفیت کار و آرامش خاطر شما را تضمین می‌کنند.",
    outro: "یک تیم، یک زبان، یک مسئولیت.",
    principles: [
      {
        id: "strategy-first",
        index: "۰۱",
        title: "استراتژی پیش از اجرا",
        text: "پیش از هر ایده، مسئله را دقیق می‌فهمیم. تصمیم‌های درست از درک درست شروع می‌شوند.",
        glyph: "compass",
      },
      {
        id: "purposeful-creativity",
        index: "۰۲",
        title: "خلاقیت هدفمند",
        text: "هر تصمیم خلاقانه باید هدفی روشن را پیش ببرد؛ زیبایی وقتی معنا پیدا می‌کند که کار کند.",
        glyph: "target",
      },
      {
        id: "connected-thinking",
        index: "۰۳",
        title: "تفکر یکپارچه",
        text: "برند، فناوری و بازاریابی را یک کل می‌بینیم؛ نه چند جزیرهٔ جدا از هم.",
        glyph: "connect",
      },
      {
        id: "long-term",
        index: "۰۴",
        title: "نگاه بلندمدت",
        text: "به دنبال نتیجه‌های زودگذر نیستیم؛ ارزشی می‌سازیم که سال‌ها با کسب‌وکار شما بماند.",
        glyph: "horizon",
      },
    ],
  },
  about: {
    index: "۰۶",
    label: "دربارهٔ ایرا",
    statement: [
      { text: "ایرا از یک باور ساده شکل گرفته: رشد پایدار از " },
      { text: "تصمیم‌های درست", emphasis: true },
      { text: " می‌آید، نه از شلوغ‌کاری." },
    ],
    body: "ما کنار کسب‌وکارها می‌ایستیم تا مسئله را درست ببینند، هویت خود را شفاف کنند و با اطمینان بیشتری حرکت کنند.",
    valuesLabel: "سه واژه که هر روز تکرار می‌کنیم",
    values: ["شفافیت", "دقت", "جسارت"],
    quote: "اعتبار در سکوت. جسارت در خلاقیت.",
    quoteTranslation: "Quiet Authority. Bold Creativity.",
    boardCaption: "برگهٔ هویت ایرا — نسخهٔ ۱٫۰",
    linkLabel: "آشنایی با خدمات ما",
  },
  contact: {
    index: "۰۷",
    label: "تماس",
    kicker: "شروع همکاری",
    title: [[{ text: "بیایید چیزی" }], [{ text: "ماندگار", accent: true }, { text: " بسازیم." }]],
    body: "یک ایده، یک مسئله یا حتی یک پرسش دربارهٔ برندتان دارید؟ کافی است یک پیام بفرستید؛ گفت‌وگو از همین‌جا شروع می‌شود.",
    rows: {
      whatsapp: "واتساپ",
      email: "ایمیل",
      phone: "تلفن",
    },
    whatsappCta: "گفت‌وگو در واتساپ",
    emailCta: "ارسال ایمیل",
    whatsappMessage: "سلام ایرا! می‌خواهم دربارهٔ یک پروژهٔ جدید گفت‌وگو کنیم.",
    socialLabel: "شبکه‌های اجتماعی",
    note: "پیام شما مستقیم به تیم ایرا می‌رسد.",
  },
  footer: {
    tagline: "استودیو برند، خلاقیت و فناوری. اعتبار در سکوت، جسارت در خلاقیت.",
    pagesTitle: "صفحات",
    servicesTitle: "خدمات",
    contactTitle: "ارتباط",
    rights: "© ۲۰۲۶ ایرا. همه حقوق محفوظ است.",
    backToTop: "بازگشت به بالا",
    languageLabel: "زبان",
    credit: "طراحی و توسعه: ایرا",
    watermark: "ایرا",
  },
  notFound: {
    title: "این صفحه پیدا نشد",
    body: "نشانی‌ای که دنبال آن بودید وجود ندارد یا جابه‌جا شده است.",
    home: "بازگشت به خانه",
  },
};

const en: SiteContent = {
  locale: "en",
  dir: "ltr",
  htmlLang: "en",
  ogLocale: "en_US",
  meta: {
    title: "IRA | Brand, Creative & Technology Studio",
    description:
      "IRA is a brand, creative and technology studio. Strategy, identity, digital marketing, digital experiences and content for brands built to be remembered.",
    keywords: [
      "IRA",
      "branding agency",
      "brand identity",
      "digital marketing",
      "web design and development",
      "social media management",
      "brand strategy",
      "creative studio",
    ],
    ogAlt: "IRA — Quiet Authority. Bold Creativity.",
  },
  common: {
    skipToContent: "Skip to main content",
    switchTo: "فارسی",
    switchToShort: "FA",
    switchAria: "Switch language to Persian",
    switchLangAttr: "fa",
    currentShort: "EN",
  },
  header: {
    nav: [
      { id: "services", label: "Services", href: "#services" },
      { id: "work", label: "Work", href: "#work" },
      { id: "approach", label: "Approach", href: "#approach" },
      { id: "about", label: "About", href: "#about" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
    cta: "Start a project",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuTitle: "Menu",
    menuContact: "Direct contact",
    menuTagline: "Quiet authority. Bold creativity.",
  },
  hero: {
    index: "01",
    metaStart: "IRA — Brand & Creative Studio",
    metaEnd: "Strategy · Identity · Digital",
    title: [[{ text: "Built" }], [{ text: "to be" }], [{ text: "remembered.", accent: true }]],
    paragraph:
      "We bring strategy, creativity and technology together to build brands that do more than get noticed — they stay with people.",
    primaryCta: "Start a project",
    secondaryCta: "View selected work",
    scroll: "Scroll",
    philosophy: ["Quiet authority", "Bold creativity"],
    artworkCaption: "“The Arch” — from the IRA identity series",
    artworkAlt: "Abstract artwork of nested arches in deep forest green with fine brass lines",
    sealText: "QUIET AUTHORITY • BOLD CREATIVITY • ",
    watermark: "IRA",
  },
  manifesto: {
    index: "02",
    label: "The belief",
    statement: [
      [{ text: "Being seen" }, { text: " is not enough." }],
      [{ text: "You have to be " }, { text: "remembered.", accent: true }],
    ],
    body: "We don't build brands for a moment. We build them for the years — where strategy, design and technology speak one language, and every decision makes the identity clearer.",
    signature: "Quiet Authority. Bold Creativity.",
    footnote: "IRA — Brand manifesto",
  },
  services: {
    index: "03",
    label: "Services",
    title: "What we do",
    intro:
      "Four disciplines, one point of view. Every engagement starts with a clear reading of the problem and ends with precise, measurable execution.",
    hint: "Select a service to see what it includes.",
    items: [
      {
        id: "brand-strategy",
        index: "01",
        title: "Brand Strategy & Identity",
        short: "We give your brand a foundation that holds.",
        description:
          "Positioning, identity systems, brand personality and communication strategy — defined so your brand speaks with one voice and shows one face in every corner of the market.",
        deliverables: ["Research & positioning", "Visual identity system", "Brand guidelines", "Communication strategy"],
      },
      {
        id: "digital-marketing",
        index: "02",
        title: "Digital Marketing",
        short: "Growth you can measure.",
        description:
          "Digital campaigns, performance marketing and growth strategy designed to find the right customers, win them and keep them.",
        deliverables: ["Digital campaigns", "Performance marketing", "Growth strategy", "Analytics & optimisation"],
      },
      {
        id: "digital-experiences",
        index: "03",
        title: "Digital Experiences",
        short: "Websites that think like your brand.",
        description:
          "We design and build websites, digital products and user experiences — from information architecture to the last pixel and line of code.",
        deliverables: ["UI/UX design", "Web & app development", "Digital product design", "Design systems"],
      },
      {
        id: "social-content",
        index: "04",
        title: "Social Media & Content",
        short: "A story worth following.",
        description:
          "Content strategy, social media management, creative campaigns and brand storytelling — told in the language of today's audience.",
        deliverables: ["Content strategy", "Social media management", "Creative campaigns", "Brand storytelling"],
      },
    ],
  },
  work: {
    index: "04",
    label: "Selected work",
    title: "Selected work",
    intro: "Every brand is a world of its own. These four concept studies show how we think and how we execute.",
    noticeLabel: "Note",
    notice:
      "The projects in this section are IRA “concept studies”, created to show our approach. They will be replaced with real client work.",
    viewCta: "View concept study",
    conceptLabel: "Concept study",
    projects: [
      {
        id: "arka",
        index: "01",
        name: "ARKA",
        latinName: "ARKA",
        category: "Brand Identity",
        sector: "Architecture studio",
        summary: "An identity drawn from architecture itself — arch, shadow and geometric order as one brand system.",
        tags: ["Brand identity", "Strategy", "Guidelines"],
        palette: ["#EFEADF", "#172A23", "#294238", "#AD9368"],
        study: {
          challenge:
            "A studio known for precise, quiet work needed an identity that carried the same precision at first glance.",
          idea:
            "We turned the arch from a building element into a brand device — a form repeated in the mark, the grid, the layouts and the motion.",
          expression:
            "Forest green and warm paper, oversized typography and a grid of guidelines: a flexible system that feels calm and assured at any scale.",
        },
      },
      {
        id: "bagh",
        index: "02",
        name: "BĀGH",
        latinName: "BĀGH",
        category: "Digital Experience",
        sector: "Botanical retail",
        summary: "A store that feels like a walk through a modern garden — calm, visual and full of detail.",
        tags: ["UX", "Web design", "E-commerce"],
        palette: ["#E9E5DB", "#294238", "#172A23", "#AD9368"],
        study: {
          challenge:
            "Buying plants online is usually dry and catalogue-like. The brand wanted to convey the feeling of caring for something alive.",
          idea:
            "We turned shopping into a guided garden visit: gentle paths, personalised care guides and a narrative that accompanies every plant.",
          expression:
            "Asymmetric grids, bespoke botanical illustration and a slow rhythm of motion — all in service of the plant itself.",
        },
      },
      {
        id: "nun",
        index: "03",
        name: "NŪN",
        latinName: "NŪN",
        category: "Content & Campaign",
        sector: "Specialty bread & coffee",
        summary: "A warm story of fresh bread and coffee — a brand that comes home every morning.",
        tags: ["Content strategy", "Campaign", "Social media"],
        palette: ["#F3F0E8", "#191A18", "#AD9368", "#172A23"],
        study: {
          challenge:
            "In a crowded bread-and-coffee market, the difference wasn't the product — it was the familiar feeling of every morning.",
          idea:
            "We built the “Morning of Nūn” content pillar: a daily stream of stories, recipes and neighbourhood faces, published on a steady rhythm.",
          expression:
            "Bold Persian typography, warm photography and a paper palette with a brass accent — an intimate yet precise voice.",
        },
      },
      {
        id: "ava",
        index: "04",
        name: "AVA",
        latinName: "AVA",
        category: "Digital Marketing",
        sector: "Audio platform",
        summary: "A sonic brand for a platform that wants to be heard — data turned into experience.",
        tags: ["Performance campaigns", "Growth strategy", "Data"],
        palette: ["#172A23", "#294238", "#AD9368", "#F3F0E8"],
        study: {
          challenge: "A young platform with a strong product but an undefined voice in a noisy market.",
          idea:
            "We moved the brand message from features to moments: every campaign was built around one listenable moment, with data steering the growth path.",
          expression:
            "Concentric waves and translucent layers of green and brass created an image of sound that works in every digital format.",
        },
      },
    ],
    dialog: {
      close: "Close",
      challenge: "Challenge",
      idea: "Idea",
      expression: "Expression",
      palette: "Palette",
      services: "Services",
      ctaLead: "Want something like this?",
      cta: "Start a conversation",
    },
  },
  approach: {
    index: "05",
    label: "Our approach",
    title: "Why IRA?",
    intro:
      "Instead of big slogans, we hold to a few simple principles — the ones that protect the quality of the work and your peace of mind.",
    outro: "One team, one language, one responsibility.",
    principles: [
      {
        id: "strategy-first",
        index: "01",
        title: "Strategy before execution",
        text: "We understand the problem before we create the solution. Right decisions begin with a clear view of the challenge.",
        glyph: "compass",
      },
      {
        id: "purposeful-creativity",
        index: "02",
        title: "Creativity with purpose",
        text: "Every creative decision has to serve a clear objective. Beauty earns its place when it works.",
        glyph: "target",
      },
      {
        id: "connected-thinking",
        index: "03",
        title: "Connected thinking",
        text: "We see brand, technology and marketing as one whole — not separate islands.",
        glyph: "connect",
      },
      {
        id: "long-term",
        index: "04",
        title: "Long-term perspective",
        text: "We're not chasing short-lived wins. We build value that stays with your business for years.",
        glyph: "horizon",
      },
    ],
  },
  about: {
    index: "06",
    label: "About IRA",
    statement: [
      { text: "IRA is built around a simple belief: sustainable growth comes from " },
      { text: "good decisions", emphasis: true },
      { text: ", not noise." },
    ],
    body: "We work alongside businesses to understand the challenge, clarify their identity, and move forward with confidence.",
    valuesLabel: "Three words we repeat every day",
    values: ["Clarity", "Precision", "Courage"],
    quote: "Quiet Authority. Bold Creativity.",
    quoteTranslation: "اعتبار در سکوت. جسارت در خلاقیت.",
    boardCaption: "IRA Brand Sheet — v1.0",
    linkLabel: "Explore our services",
  },
  contact: {
    index: "07",
    label: "Contact",
    kicker: "Start a project",
    title: [[{ text: "Let’s build" }], [{ text: "something " }, { text: "lasting.", accent: true }]],
    body: "Have an idea, a problem, or even a question about your brand? Send a message — the conversation starts right here.",
    rows: {
      whatsapp: "WhatsApp",
      email: "Email",
      phone: "Phone",
    },
    whatsappCta: "Chat on WhatsApp",
    emailCta: "Send an email",
    whatsappMessage: "Hello IRA! I'd like to talk about a new project.",
    socialLabel: "Social",
    note: "Your message goes straight to the IRA team.",
  },
  footer: {
    tagline: "A brand, creative and technology studio. Quiet authority, bold creativity.",
    pagesTitle: "Pages",
    servicesTitle: "Services",
    contactTitle: "Contact",
    rights: "© 2026 IRA. All rights reserved.",
    backToTop: "Back to top",
    languageLabel: "Language",
    credit: "Designed & built by IRA",
    watermark: "IRA",
  },
  notFound: {
    title: "This page could not be found",
    body: "The address you were looking for doesn’t exist or has moved.",
    home: "Back to home",
  },
};

export const content: Record<Locale, SiteContent> = { fa, en };

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}
