export const foundedYear = 2010;
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@oasisagency.is";
export const siteDomain = "oasisagency.is";

export const analytics = {
  websiteId: "f7a34248-d8a1-4317-8fdc-fbcbff7c4fab",
  domains: siteDomain,
};
export const yearsExperience = new Date().getFullYear() - foundedYear;

export const products = [
  "Websites",
  "Digital presence strategy",
  "Video campaigns",
  "Search visibility",
];

export const hero = {
  eyebrow: "Oasis Creative Studios",
  headline: "Websites that bring in your next customer",
  sub: "Websites, strategy, video campaigns, and search visibility. A Connecticut studio that actually builds.",
};

export const about = {
  eyebrow: "Who we are",
  headline: "Design that holds up. Engineering that ships.",
  body: "Oasis is a creative studio with real product and engineering depth. Designing and building product at scale since 2010, now pointed at ambitious businesses that need more than a template.",
  loveLine: "We love helping churches, ministries, and non-profits.",
  cta: { label: "How we work", href: "/how-we-work" },
};

export interface Service {
  number: string;
  title: string;
  short: string;
  visual: "websites" | "strategy" | "video" | "search";
  line?: string;
  copyShort?: string;
  copy: string;
  price?: string;
  note?: string;
  image?: string;
  video?: string;
  videoWebm?: string;
  focus?: [number, number, number, number][];
  alt?: string;
  frame?: "browser";
  href: string;
  example?: { label: string; href: string };
  tags?: string[];
}

export const services: Service[] = [
  {
    number: "01",
    title: "Websites",
    short: "Websites",
    visual: "websites",
    copy: "Custom-built, not a template. Your content moved over, hosted, and cared for after launch.",
    price: "Starting at $2,500 to launch, plus about $250/mo for care and hosting.",
    note: "Care is month-to-month. No minimum term.",
    image: "/work/cornerstone-hero-poster.jpg",
    video: "/work/cornerstone-hero-loop.mp4",
    videoWebm: "/work/cornerstone-hero-loop.webm",
    alt: "The cinematic hero film from the Cornerstone Church website, playing muted",
    frame: "browser",
    href: "/contact?need=websites",
    example: { label: "See the live site", href: "https://cornerstonechurchma.com/" },
  },
  {
    number: "02",
    title: "Digital presence strategy",
    short: "Strategy",
    visual: "strategy",
    line: "Plan once. Keep the roadmap.",
    copy: "We audit how you show up online, map what's holding you back, and write a 90-day roadmap in priority order. Run it yourself or hand it to anyone: your team, your web person, or us.",
    price: "Starting at $1,500, one-time.",
    note: "A plan and a walkthrough, not monthly work.",
    tags: ["Audit", "90-day roadmap", "Priorities", "Walkthrough", "Hand-off"],
    href: "/contact?need=digital-presence-strategy",
  },
  {
    number: "03",
    title: "Video campaigns",
    short: "Video",
    visual: "video",
    copy: "Short promo and campaign videos edited from licensed b-roll and music, with voiceover and custom graphics, plus your own footage when it meets our standard.",
    copyShort: "Short promo and campaign videos edited from licensed b-roll and music, with voiceover and custom graphics.",
    price: "Starting at $1,500, one-time, per campaign.",
    note: "No on-location filming or ongoing social posting.",
    image: "/work/foster-the-city-poster.jpg",
    video: "/work/foster-the-city-loop.mp4",
    videoWebm: "/work/foster-the-city-loop.webm",
    focus: [
      [0.61, 0.15, 0.71, 0.33],
      [0.49, 0.43, 0.6, 0.61],
    ],
    alt: "Foster the City, made for Cornerstone Church, playing muted",
    href: "/contact?need=video-campaigns",
    example: { label: "Watch Foster the City", href: "/work#video" },
  },
  {
    number: "04",
    title: "Search visibility",
    short: "Search",
    visual: "search",
    line: "Show up in Google and in AI answers.",
    copy: "Every month, on any site (Wix, Squarespace, WordPress or ours), we tune your Google Business Profile, build a steady review habit, and clean up your listings and key pages so Google, Bing and AI tools can find and trust you. You get a simple monthly report.",
    copyShort: "Every month, on any site, we tune your Google Business Profile, build reviews, clean up listings and key pages, and report back.",
    price: "From $750/mo, plus a $1,000 onboarding fee.",
    note: "3-month minimum. No ranking guarantees, no gimmicks.",
    tags: ["Google Business Profile", "Reviews", "Listings", "AI search"],
    href: "/contact?need=search-visibility",
  },
];

export const statement =
  "Most agencies hand you a template and hit a wall the first time you need something real. We build the thing.";

export const metrics = [
  { value: yearsExperience, label: "Years", detail: `Designing and building product at scale since ${foundedYear}.` },
  { value: 100, suffix: "%", label: "Custom code", detail: "Every site is written by hand. No templates, no page builders." },
];

export const ctaBand = {
  headline: "Ready to build?",
  cta: { label: "Start a project", href: "/contact" },
};

export const social = [
  { label: "YouTube", href: "https://www.youtube.com/channel/UCB6flClJ6upknlnEAXG1agQ" },
];

export const footerLinks = [
  { label: "Work", href: "/work" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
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
