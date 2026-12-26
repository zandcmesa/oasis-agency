export interface Feature {
  title: string;
  body: string;
}

export interface ReceiveGroup {
  label?: string;
  features: Feature[];
  included: { label?: string; items: string[] }[];
}

export interface DetailRow {
  heading: string;
  body?: string[];
  items?: string[];
  columns?: boolean;
  groups?: { label: string; items: string[] }[];
  receive?: ReceiveGroup[];
}

export interface PriceItem {
  label: string;
  prefix?: string;
  amount: string;
  detail: string;
}

export interface ProofItem {
  name: string;
  label?: string;
  body: string;
  href: string;
  linkLabel: string;
  desktop: { src: string; alt: string };
  phone: { src: string; alt: string; width: number; height: number };
}

export type Proof =
  | { kind: "websites"; heading: string; items: ProofItem[] }
  | { kind: "video"; heading: string; caption: string; credits: string }
  | { kind: "outcomes"; heading: string; intro: string; items: string[]; note: string };

export interface Offer {
  slug: string;
  path: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  lead: string[];
  price: string;
  terms: string;
  cta: { label: string; href: string };
  buildOptions?: {
    heading: string;
    intro: string;
    options: { title: string; kicker?: string; body: string; points: string[]; price: string; meta?: string[] }[];
    note: string;
  };
  details: DetailRow[];
  pricing: { items: PriceItem[]; terms: string[] };
  care?: { heading: string; intro: string; rows: DetailRow[] };
  proof: Proof;
  closing: string;
}

export const scopeNote = "We'll agree on the scope and final price with you before any work starts.";

// Kestrel Hollow demonstration build, the second proof item on /websites/. A fictional client, so it always
// carries its label.
export const kestrelHollow: { enabled: boolean; item: ProofItem } = {
  enabled: true,
  item: {
    name: "Kestrel Hollow Family Services",
    label: "WordPress demonstration",
    body: "A custom WordPress block-theme demonstration for a fictional adoption and family nonprofit, built with multi-program architecture, site-wide search, and WCAG 2.1 AA accessibility.",
    href: "https://kestrelhollow.oasisagency.is",
    linkLabel: "Visit the live demo",
    desktop: {
      src: "/work/kestrel-hollow-site-home.jpg",
      alt: "The Kestrel Hollow Family Services demonstration homepage on a desktop browser",
    },
    phone: {
      src: "/work/kestrel-hollow-site-home-phone.jpg",
      alt: "The same demonstration homepage on a phone",
      width: 780,
      height: 1688,
    },
  },
};

const cornerstone: ProofItem = {
  name: "Cornerstone Church",
  body: "A custom website for a church in East Longmeadow, Massachusetts, with a cinematic hero film and a sermon library.",
  href: "https://cornerstonechurchma.com/",
  linkLabel: "Visit the live site",
  desktop: { src: "/work/cornerstone-site-home.jpg", alt: "The Cornerstone Church homepage on a desktop browser" },
  phone: { src: "/work/cornerstone-site-home-phone.jpg", alt: "The same homepage on a phone", width: 824, height: 1830 },
};

const websites: Offer = {
  slug: "websites",
  path: "/websites/",
  name: "Websites",
  metaTitle: "Custom websites | Oasis Creative Studios",
  metaDescription:
    "Custom websites in two tiers: from $3,500 for a hand-coded small-business site, or from $12,000 for an organization site on WordPress, plus $350/mo Care.",
  lead: [
    "A custom website for an independent business, nonprofit, or ministry, built around how you work instead of pulled from a template.",
    "We launch it, then host it and care for it, and you keep the domain, the accounts, and the code.",
  ],
  price: "From $3,500 for a small-business site, or from $12,000 for an organization site, plus $350/mo for managed hosting and Care.",
  terms: "About 3 weeks or about 10 to 16 weeks, depending on the tier. Care is month-to-month.",
  cta: { label: "Start a website project", href: "/contact/?need=websites" },
  buildOptions: {
    heading: "Two ways to build",
    intro: "We build two kinds of sites. Which one fits depends on how many people make decisions, how much content you already have, and who will publish after launch. We talk it through with you before we quote.",
    options: [
      {
        title: "Small-business custom site",
        kicker: "Hand-coded, up to 5 pages",
        body: "Best when one person approves the work and you want us to handle updates for you, with no website software to learn.",
        points: [
          "Up to 5 custom pages",
          "Fast, lightweight code",
          "Built to target WCAG 2.1 AA",
          "Contact form and analytics",
          "On-page SEO and redirects",
          "Small updates included in Care",
        ],
        price: "Starting at $3,500",
        meta: ["About 3 weeks", "Plus $350/mo for managed hosting and Care"],
      },
      {
        title: "Organization and multi-program site",
        kicker: "WordPress on a custom block theme",
        body: "Best when non-technical staff need to publish and manage pages, posts, and media after launch, with years of existing content to migrate.",
        points: [
          "Information architecture and content migration",
          "Site-wide search",
          "WCAG 2.1 AA verification",
          "Third-party integrations",
          "Multi-stakeholder review",
          "Live staff training",
        ],
        price: "Starting at $12,000",
        meta: ["Typical full rebuilds run $15,000 to $25,000", "About 10 to 16 weeks", "Plus $350/mo for managed hosting and Care"],
      },
    ],
    note: scopeNote,
  },
  details: [
    {
      heading: "What you receive",
      receive: [
        {
          label: "Small-business site",
          features: [
            {
              title: "Custom design, not a template",
              body: "Up to 5 custom content pages (Home, About, Services, Work or Gallery, Contact), built responsively for phones and desktops.",
            },
            {
              title: "Search and accessibility built in",
              body: "Basic on-page SEO, redirects from old URLs, analytics matched to your Privacy page, and built to target WCAG 2.1 AA.",
            },
            {
              title: "Launch and clean handoff",
              body: "Launch, DNS cutover, a site owner's guide, and a short walkthrough video.",
            },
          ],
          included: [
            {
              items: [
                "Discovery and sitemap",
                "Contact form",
                "One link or button to your booking or ordering tool",
                "Accessibility and Privacy pages",
              ],
            },
          ],
        },
        {
          label: "Organization site, also includes",
          features: [
            {
              title: "Custom WordPress block theme",
              body: "Reusable patterns, structured content, and publishing guardrails so non-technical staff can update pages safely.",
            },
            {
              title: "Content migration and site-wide search",
              body: "Information architecture, redirects for existing pages, posts, and PDFs, plus search across the whole site.",
            },
            {
              title: "Verified accessibility and staff training",
              body: "WCAG 2.1 AA verification across every template, search flow, and form, plus live staff training and owner documentation.",
            },
          ],
          included: [
            { items: ["Custom design for program pages", "Third-party integrations", "Multi-stakeholder review rounds and formal QA"] },
          ],
        },
      ],
    },
    {
      heading: "Accessibility and security",
      body: [
        "We build every site with WCAG 2.1 AA accessibility in mind from the first layout: clear structure, readable contrast, visible focus, and pages that work with a keyboard and a screen reader.",
        "Security gets the same care. Small-business sites are clean, lightweight code with no plugins to patch, and organization sites run on a hardened WordPress block theme. Every site launches with SSL, and Care keeps it updated, backed up, and monitored.",
        "We won't promise a compliance certificate or a site that can never be hacked. We do the practical work carefully, and we keep doing it after launch.",
      ],
    },
    {
      heading: "Timeline",
      body: [
        "Small-business site: about 3 weeks from kickoff, if content and feedback arrive on time.",
        "Organization site: about 10 to 16 weeks, depending on how much content moves over and how many people review the work.",
        "We set your content due date with you at kickoff, so the schedule holds.",
      ],
    },
    {
      heading: "Revisions",
      body: [
        "2 rounds of revisions in each design phase.",
        "Organization sites add multi-stakeholder review and formal QA before launch.",
      ],
    },
    {
      heading: "What you provide",
      items: [
        "Your copy and photos, by the due date we set at kickoff. If you would like us to write the copy, we quote it separately.",
        "Feedback on each design round, so the schedule holds.",
        "For an organization site, access to your current site, so we can audit and move your existing content.",
      ],
    },
    {
      heading: "What is not included",
      columns: true,
      items: [
        "Copywriting",
        "Photography",
        "Logo or brand design",
        "E-commerce",
        "Paid ads",
        "Translations",
        "Ongoing SEO",
        "Third-party tool fees and domain fees",
        "On a small-business site, third-party tools embedded inside your pages (the one button or link above is included)",
        "On a small-business site, pages beyond the 5 content pages",
      ],
    },
  ],
  pricing: {
    items: [
      { label: "Small-business site", prefix: "Starting at", amount: "$3,500", detail: "Hand-coded, up to 5 pages, about 3 weeks." },
      {
        label: "Organization site",
        prefix: "Starting at",
        amount: "$12,000",
        detail: "WordPress, about 10 to 16 weeks. Typical full rebuilds run $15,000 to $25,000.",
      },
      { label: "Managed hosting and Care", amount: "$350/mo", detail: "For either tier. Month-to-month, with 30 days' written notice." },
    ],
    terms: ["You keep the domain, the accounts, and the code.", "On exit you get a full export of your site."],
  },
  care: {
    heading: "Care after launch",
    intro: "Care keeps the site safe, current, and easy to change once it is live. It is $350/mo, month-to-month, with 30 days' written notice.",
    rows: [
      {
        heading: "What Care includes",
        items: [
          "Managed hosting and SSL while you are on the plan",
          "Security and dependency updates",
          "Uptime, SSL, and domain-expiry monitoring",
          "Backups, with version history and a monthly export",
          "A short monthly care report",
          "Unlimited small changes, one open at a time, each delivered within 2 business days of becoming the open request",
        ],
      },
      {
        heading: "Not included in Care",
        columns: true,
        items: [
          "New sections, new pages, or new features",
          "Redesigns",
          "Copywriting",
          "SEO campaigns",
          "Photography",
          "Domain registration fees",
          "Third-party tool fees",
        ],
      },
      {
        heading: "If you leave",
        body: ["You get a full export of your site. Nothing is held hostage."],
      },
    ],
  },
  proof: { kind: "websites", heading: "Recent work", items: [cornerstone] },
  closing: "Tell us about your website.",
};

const seo: Offer = {
  slug: "seo-ai-search",
  path: "/seo-ai-search/",
  name: "SEO & AI search",
  metaTitle: "SEO & AI search | Oasis Creative Studios",
  metaDescription:
    "SEO and AI search care from $750/mo plus $1,000 onboarding. Google Business Profile, reviews, listings, key pages, and a short weekly report, on any site.",
  lead: [
    "Monthly work that helps you show up in Google and in AI answers, with a short report every week.",
    "It works on any site, including Wix, Squarespace, WordPress, or one we built.",
  ],
  price: "From $750/mo, plus a $1,000 onboarding.",
  terms: "3-month minimum, then 30 days' notice. No ranking guarantees.",
  cta: { label: "Start an SEO project", href: "/contact/?need=seo-ai-search" },
  details: [
    {
      heading: "What you receive",
      receive: [
        {
          features: [
            {
              title: "Full audit and baseline",
              body: "Audit of your Google Business Profile, listings, and key pages, with a clear baseline and first fixes mapped out.",
            },
            {
              title: "Monthly Google, listings, and review care",
              body: "Ongoing Google Business Profile care, consistent listings, key-page updates, and a steady review-ask setup.",
            },
            {
              title: "A short weekly report, every week",
              body: "Quiet weeks included, covering what we fixed, what we found, and any change we made.",
            },
          ],
          included: [
            {
              label: "Onboarding",
              items: [
                "An audit of your profile and listings",
                "A baseline to compare later changes against",
                "A review-ask setup",
                "A written list of the first key-page fixes",
              ],
            },
            {
              label: "Each month",
              items: [
                "Ongoing Google Business Profile care",
                "A steady review-ask cadence",
                "Consistent listings",
                "Work on your key pages",
                "A short weekly report, quiet weeks included, covering what was fixed, what was found, and any change made",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Timeline",
      body: ["Onboarding comes first, then the monthly work begins.", "The first 3 months are the minimum term. After that it runs month to month."],
    },
    {
      heading: "Cadence",
      items: ["A short report every week, quiet weeks included", "Ongoing care every month", "A 3-month minimum, then 30 days' notice to stop"],
    },
    {
      heading: "What you provide",
      items: [
        "Access to your Google Business Profile, your listings, and your website, or an introduction to whoever manages them",
        "Answers to questions only you can answer, such as your hours and services",
      ],
    },
    {
      heading: "What is not included",
      columns: true,
      items: ["New town or service pages, which we quote separately at a fixed price", "Ad spend", "Ranking guarantees"],
    },
  ],
  pricing: {
    items: [
      { label: "Onboarding", amount: "$1,000", detail: "One-time, at the start." },
      { label: "Monthly", prefix: "From", amount: "$750/mo", detail: "3-month minimum, then 30 days' notice." },
    ],
    terms: ["No ranking guarantees.", "Works on any site, including Wix, Squarespace, WordPress, or one we built."],
  },
  proof: {
    kind: "outcomes",
    heading: "What this makes possible",
    intro: "The kinds of results this work is built for.",
    items: [
      "Your Google profile shows the right hours, services, and description when someone searches for you.",
      "Your name, address, and phone number read the same across your listings.",
      "Reviews arrive steadily, and each one gets an answer.",
      "Your key pages answer the questions people actually ask before they reach out.",
      "AI assistants describe your business correctly.",
      "You can see what changed each week, in plain language.",
    ],
    note: "These are aims, not promises. Search engines and AI tools decide what they show, so we never guarantee rankings.",
  },
  closing: "Tell us where you want to be found.",
};

const video: Offer = {
  slug: "video-campaigns",
  path: "/video-campaigns/",
  name: "Video campaigns",
  metaTitle: "Video campaigns | Oasis Creative Studios",
  metaDescription:
    "Short campaign films from $1,500, one-time. A 30 to 60 second hero film with a script, voiceover, licensed b-roll and music, delivered in 16:9 and 9:16.",
  lead: [
    "A short, cinematic film that gives people a reason to stop and watch.",
    "We write the script and edit the film from licensed b-roll and music, with a voiceover and custom graphics.",
  ],
  price: "Starting at $1,500, one-time, per campaign.",
  terms: "We'll set the schedule with you before any work starts.",
  cta: { label: "Start a video campaign", href: "/contact/?need=video-campaigns" },
  details: [
    {
      heading: "What you receive",
      receive: [
        {
          features: [
            {
              title: "One 30 to 60 second hero film",
              body: "Scripted, voiced in English, and edited from licensed b-roll and music with custom graphics like logo end cards.",
            },
            {
              title: "Delivered for web and phones",
              body: "Exported in 2 aspect ratios: 16:9 for your website and 9:16 for social and mobile.",
            },
          ],
          included: [
            { items: ["A script and one English voiceover", "Licensed b-roll and music", "Custom graphics, such as logo end cards"] },
          ],
        },
      ],
    },
    {
      heading: "Timeline",
      body: ["We'll set the schedule with you before any work starts."],
    },
    {
      heading: "Revisions",
      body: ["2 rounds of revisions on the film."],
    },
    {
      heading: "What you provide",
      items: [
        "Your logo for the graphics",
        "Your own footage, if you have it. We use it when it meets our standard.",
      ],
    },
    {
      heading: "What is not included",
      columns: true,
      items: [
        "On-location filming",
        "Ongoing social posting",
        "Extra cutdowns",
        "Extra aspect ratios",
        "Extra voiceovers",
        "A second campaign concept",
      ],
    },
  ],
  pricing: {
    items: [{ label: "Per campaign", prefix: "Starting at", amount: "$1,500", detail: "One-time, for one campaign." }],
    terms: ["Your own footage is welcome when it meets our standard."],
  },
  proof: {
    kind: "video",
    heading: "Recent work",
    caption: "Foster The City: Ministry Launch Campaign, made for Cornerstone Church",
    credits: "Licensed b-roll, edit, music, voiceover, and end-card logos. Press play for sound. Captions are in the player.",
  },
  closing: "Tell us what the campaign is for.",
};

const strategy: Offer = {
  slug: "digital-presence-strategy",
  path: "/digital-presence-strategy/",
  name: "Digital presence strategy",
  metaTitle: "Digital presence strategy | Oasis Creative Studios",
  metaDescription:
    "A one-time audit of how you show up online and a written 90-day plan in priority order. Starting at $1,500, about 3 to 4 weeks, with a 60-minute walkthrough.",
  lead: [
    "A one-time look at everywhere people meet you online, and a written 90-day plan in priority order.",
    "You can run the plan yourself, hand it to someone on your team, or ask us to take the work from here.",
  ],
  price: "Starting at $1,500, one-time.",
  terms: "About 3 to 4 weeks.",
  cta: { label: "Start a strategy project", href: "/contact/?need=digital-presence-strategy" },
  details: [
    {
      heading: "What you receive",
      receive: [
        {
          features: [
            {
              title: "Full online audit",
              body: "After a discovery session, a review of your website, search listings including Google Business Profile, social accounts, and reviews.",
            },
            {
              title: "Written 90-day plan and 60-minute walkthrough",
              body: "A clear, prioritized roadmap you can run yourself, hand to your team, or ask us to carry out, walked through live with 2 rounds of revisions.",
            },
          ],
          included: [
            { items: ["Discovery session", "Written priority audit", "60-minute live walkthrough", "2 rounds of revisions on the plan"] },
          ],
        },
      ],
    },
    {
      heading: "Timeline",
      body: ["About 3 to 4 weeks. We'll set the dates with you before any work starts."],
    },
    {
      heading: "Revisions",
      body: ["2 rounds on the written plan."],
    },
    {
      heading: "What you provide",
      items: ["Time for the discovery session and the walkthrough", "Links to the places you already show up online"],
    },
    {
      heading: "What is not included",
      columns: true,
      items: ["Carrying out the plan", "Ad spend", "Content production", "Website changes"],
    },
  ],
  pricing: {
    items: [{ label: "One-time", prefix: "Starting at", amount: "$1,500", detail: "A plan and a walkthrough, with no monthly commitment." }],
    terms: ["The plan is yours to run, hand off, or bring back to us."],
  },
  proof: {
    kind: "outcomes",
    heading: "What this makes possible",
    intro: "What a clear plan lets you do.",
    items: [
      "See one clear picture of everywhere people meet you online, and where the story changes from one place to the next.",
      "Keep the same name, look, and facts, like your hours and what you offer, across your website, Google, social profiles, and email.",
      "Work from a written plan that separates quick fixes this month, the next 90 days, and longer-term work, in priority order.",
      "Know who holds each account and login, so access is shared and protected.",
      "Know which work pays back first, so a small team spends its time well.",
    ],
    note: "These are aims, not promised results. We write every plan for the business or organization in front of us.",
  },
  closing: "Tell us where it feels stuck.",
};

export const offers = { websites, seo, video, strategy };
