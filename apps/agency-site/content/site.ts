import { slugify } from "@/lib/utils";

export const foundedYear = 2010;
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@oasisagency.is";
export const siteDomain = "oasisagency.is";

export const analytics = {
  websiteId: "f7a34248-d8a1-4317-8fdc-fbcbff7c4fab",
  domains: siteDomain,
};
export const yearsExperience = new Date().getFullYear() - foundedYear;

export const hero = {
  eyebrow: "Oasis Creative Studios",
  headline: "We create a digital presence as good as your work in person.",
  sub: "We build your website, keep you easy to find in search, make cinematic videos, and plan what comes next.",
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
  slug?: string;
  formValue?: string;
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
    line: "Custom-built, not a template. Hosted and cared for after launch.",
    copy: "A custom site, built for how you work, not a template. We move your content over, launch it, host it, and keep it cared for after launch.",
    price: "Starting at $2,500 to launch, plus about $250/mo for care and hosting.",
    menuNote: "From $2,500 to launch, plus about $250/mo care",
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
    title: "SEO & AI search",
    short: "SEO & AI search",
    big: "SEO\u00a0&\u00a0AI Search",
    label: "SEO & AI search",
    visual: "search",
    line: "Show up in Google and in AI answers.",
    copy: "We work on any site, including Wix, Squarespace, WordPress, or one we built. We tune your Google Business Profile, set up a steady way to ask for reviews, and clean up your listings and key pages so Google, Bing, and AI tools can find and trust you.",
    report: "Every week you get a short report, quiet weeks included. It covers the fixes we made, the problems we found and how we fixed them, and the trends we are seeing. If something needs to change, we make the change and write it down in the report.",
    price: "From $750/mo, plus a $1,000 onboarding fee.",
    menuNote: "From $750/mo, plus $1,000 onboarding",
    note: "3-month minimum. No ranking guarantees.",
    tags: ["Google Business Profile", "Reviews", "Listings", "AI search"],
    href: "/contact?need=seo-ai-search",
    slug: "seo-ai-search",
    formValue: "Search visibility",
  },
  {
    number: "03",
    title: "Video campaigns",
    short: "Video",
    big: "Video",
    visual: "video",
    line: "Short, cinematic promo and campaign videos, edited and finished.",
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
    href: "/contact?need=video-campaigns",
  },
  {
    number: "04",
    title: "Digital presence strategy",
    short: "Strategy",
    big: "Digital Presence",
    visual: "strategy",
    line: "One digital presence plan for your website, search and social.",
    copy: "We look at how you show up online across your website, search, and social. We write a 90-day roadmap in priority order, then walk you through it. You can run the plan yourself, hand it to someone on your team, or ask us to take the work from here.",
    price: "Starting at $1,500, one-time.",
    menuNote: "From $1,500, one-time",
    scope: "A plan and a walkthrough, not monthly work.",
    tags: ["Audit", "90-day roadmap", "Priorities", "Walkthrough", "Hand-off"],
    href: "/contact?need=digital-presence-strategy",
  },
];

export const products = services.map((s) => s.title);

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
  slugs: [...new Set([s.slug ?? slugify(s.title), slugify(s.title), slugify(s.formValue ?? s.title)])],
}));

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
