import { slugify } from "@/lib/utils";

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@oasisagency.is";
export const siteDomain = "oasisagency.is";

export const analytics = {
  websiteId: "f7a34248-d8a1-4317-8fdc-fbcbff7c4fab",
  domains: siteDomain,
};

export const hero = {
  eyebrow: "Oasis Creative Studios",
  headline: "Be refreshing, when so much online feels the same.",
  sub: "Custom websites, search, and video built to help people find you and reach out.",
};

export const homeTitle = "Oasis Creative Studios | Be refreshing, when so much online feels the same";
export const homeDescription =
  "Custom websites, SEO and AI search, short cinematic videos, and a clear plan for what comes next. Calm, considered work, made in Somers, Connecticut.";

export const aboutTitle = "About | Oasis Creative Studios";
export const aboutDescription =
  "Oasis Creative Studios is based in Somers, Connecticut. We build custom websites, help you show up in search, make short cinematic videos, and write a plan for what comes next.";

export const story = {
  eyebrow: "Our story",
  headline: "Build an oasis in a desert of website templates and flashy fluff.",
  paragraphs: [
    "I started Oasis Creative Studios to help people build things that stand out from the pack, and to be a refreshing break from the sameness online. I also know what it's like to be busy and just need things taken off your plate and handled professionally.",
    "After almost two decades in big tech at companies like Google, I've helped build products and experiences used by billions of people. Too many business owners and organization leaders I talk to have hired agencies that hit a wall the moment custom work goes beyond a template. Oasis fills that gap. We build the things most agencies shy away from.",
    "We're based in Somers, Connecticut, and we work with independent service businesses first: shops, trades, clinics, salons, and teams like them. We build custom websites, help you rank in search and AI answers, produce short cinematic videos, and put together clear action plans so you look sharp across every platform.",
    "We also have a heart to serve nonprofits and ministries. When the fit is right, we help them communicate clearly so more of their energy goes to their people and their mission.",
    "Whoever you serve, people should walk away from your work feeling clearer, and a little more inspired.",
  ],
  signoff: "Zach Mesa, Founder",
  photo: { src: "/about/zach", widths: [480, 700], width: 700, height: 875, alt: "Zach Mesa, who started Oasis" },
};

export interface Service {
  number: string;
  title: string;
  short: string;
  big: string;
  label?: string;
  visual: "websites" | "strategy" | "video" | "search";
  line?: string;
  copy: string;
  report?: string;
  price?: string;
  menuNote?: string;
  note?: string;
  scope?: string;
  image?: string;
  video?: string;
  videoWebm?: string;
  focus?: [number, number, number, number][];
  alt?: string;
  frame?: "browser";
  href: string;
  page: string;
  slug?: string;
  formValue?: string;
  aliases?: string[];
  example?: { label: string; href: string };
  tags?: string[];
}

export const services: Service[] = [
  {
    number: "01",
    title: "Websites",
    short: "Websites",
    big: "Websites",
    visual: "websites",
    line: "Built around how you work, then hosted and cared for after launch.",
    copy: "A custom site built around how you work, in two tiers: a hand-coded small-business site of up to 5 pages, about 3 weeks, or an organization and multi-program site on WordPress with a custom block theme your staff can edit, about 10 to 16 weeks. We launch it, then host it and care for it after launch.",
    price: "From $3,500 for a small-business site, from $12,000 for an organization site, plus $350/mo Care.",
    menuNote: "From $3,500 small business, $12,000 organization, plus $350/mo care",
    note: "Care is month-to-month, with 30 days' notice.",
    image: "/work/cornerstone-hero-poster.jpg",
    video: "/work/cornerstone-hero-loop.mp4",
    videoWebm: "/work/cornerstone-hero-loop.webm",
    alt: "The cinematic hero film from the Cornerstone Church website, playing muted",
    frame: "browser",
    href: "/contact/?need=websites",
    aliases: ["website"],
    page: "/websites/",
    example: { label: "See the live site", href: "https://cornerstonechurchma.com/" },
  },
  {
    number: "02",
    title: "SEO & AI search",
    short: "SEO & AI search",
    big: "SEO\u00a0&\u00a0AI Search",
    label: "SEO & AI search",
    visual: "search",
    line: "Show up in Google and in AI answers, with steady care and a short report every week.",
    copy: "We work on any site, including Wix, Squarespace, WordPress, or one we built. We tune your Google Business Profile, set up a steady way to ask for reviews, and clean up your listings and key pages so Google, Bing, and AI tools can find and trust you.",
    report: "Every week you get a short report, quiet weeks included. It covers the fixes we made, the problems we found and how we fixed them, and the trends we are seeing. If something needs to change, we make the change and write it down in the report.",
    price: "From $750/mo, plus a $1,000 onboarding fee.",
    menuNote: "From $750/mo, plus $1,000 onboarding",
    note: "3-month minimum. No ranking guarantees.",
    tags: ["Google Business Profile", "Reviews", "Listings", "AI search"],
    href: "/contact/?need=seo-ai-search",
    page: "/seo-ai-search/",
    slug: "seo-ai-search",
    aliases: ["seo", "search-visibility"],
  },
  {
    number: "03",
    title: "Video campaigns",
    short: "Video",
    big: "Video campaigns",
    visual: "video",
    line: "Short, cinematic campaign videos that give people a reason to stop and watch.",
    copy: "Short, cinematic promo and campaign videos, edited from licensed b-roll and music, with voiceover and custom graphics. We can also use your own footage when it meets our standard.",
    price: "Starting at $1,500, one-time, per campaign.",
    menuNote: "From $1,500 per campaign",
    scope: "No on-location filming or ongoing social posting.",
    image: "/work/foster-the-city-poster.jpg",
    video: "/work/foster-the-city-loop.mp4",
    videoWebm: "/work/foster-the-city-loop.webm",
    focus: [
      [0.6, 0.2, 0.72, 0.4],
      [0.47, 0.45, 0.58, 0.65],
    ],
    alt: "Foster the City, made for Cornerstone Church, playing muted",
    href: "/contact/?need=video-campaigns",
    aliases: ["video"],
    page: "/video-campaigns/",
  },
  {
    number: "04",
    title: "Digital presence strategy",
    short: "Strategy",
    big: "Digital presence strategy",
    visual: "strategy",
    line: "Show up professionally everywhere online, with a clear 90-day plan you can run yourself or hire us to carry out.",
    copy: "We look at how you show up online across your website, search, and social. We write a 90-day roadmap in priority order, then walk you through it. You can run the plan yourself, hand it to someone on your team, or ask us to take the work from here.",
    price: "Starting at $1,500, one-time.",
    menuNote: "From $1,500, one-time",
    scope: "A plan and a walkthrough, not monthly work.",
    tags: ["Audit", "90-day roadmap", "Priorities", "Walkthrough", "Hand-off"],
    href: "/contact/?need=digital-presence-strategy",
    aliases: ["strategy"],
    page: "/digital-presence-strategy/",
  },
];

export const products = services.map((s) => s.title);
export const productLinks = services.map((s) => ({ label: s.title, href: s.page }));

export interface NeedOption {
  label: string;
  value: string;
  note?: string;
  slugs: string[];
}

export const needOptions: NeedOption[] = services.map((s) => ({
  label: s.title,
  value: s.formValue ?? s.title,
  note: s.menuNote,
  slugs: [...new Set([s.slug ?? slugify(s.title), slugify(s.title), slugify(s.formValue ?? s.title), ...(s.aliases ?? [])])],
}));

export function needFromSearch(search: string, options: NeedOption[] = needOptions) {
  const need = (new URLSearchParams(search).get("need") ?? "").trim().toLowerCase();
  return need ? (options.find((o) => o.slugs.includes(need))?.value ?? "") : "";
}

const needMap = Object.fromEntries(needOptions.flatMap((o) => o.slugs.map((slug) => [slug, o.value])));

// Runs inline right after the /contact form, before first paint, so the static HTML's native select already shows the
// ?need= service. Static text, so scripts/gen-headers.mjs hashes it into the CSP like the motion script.
export const needInitScript = `try{var m=${JSON.stringify(needMap)},n=(new URLSearchParams(location.search).get("need")||"").trim().toLowerCase(),s=document.getElementById("cf-product");if(s&&m[n])s.value=m[n]}catch(e){}`;

export const statement =
  "Most agencies hand you a template and hit a wall the first time you need something real. We build the thing.";

export const metrics = [
  { value: 100, suffix: "%", label: "Custom design", detail: "Every site is designed around how you work. No off-the-shelf templates." },
];

export const ctaBand = {
  headline: "Start with a conversation.",
  cta: { label: "Start a project", href: "/contact" },
};

export const social = [
  { label: "YouTube", href: "https://www.youtube.com/channel/UCB6flClJ6upknlnEAXG1agQ" },
];

export const outcomes = {
  headline: "Websites, search, and video that help customers find and choose\u00a0you.",
  items: [
    { label: "Websites", outcome: "Make it easy to call, book, or\u00a0order.", href: "/websites/" },
    { label: "SEO & AI search", outcome: "Help people nearby find\u00a0you.", href: "/seo-ai-search/" },
    { label: "Video campaigns", outcome: "Tell your story in 60 seconds or\u00a0less.", href: "/video-campaigns/" },
    { label: "Digital presence strategy", outcome: "Know what to fix\u00a0first.", href: "/digital-presence-strategy/" },
  ],
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = navLinks;

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Terms", href: "/terms" },
];

export const testimonialsSample = [
  {
    quote: "Sample quote. Replace with a real client testimonial before this block ships on a live page.",
    name: "Client name",
    role: "Role, Organization",
  },
  {
    quote: "Sample quote. The card handles two to four lines at this size without breaking the grid.",
    name: "Client name",
    role: "Role, Organization",
  },
  {
    quote: "Sample quote. Keep it to one idea per testimonial.",
    name: "Client name",
    role: "Role, Organization",
  },
];
