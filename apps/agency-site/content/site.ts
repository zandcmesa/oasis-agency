import { slugify } from "@/lib/utils";

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@oasisagency.is";
export const siteDomain = "oasisagency.is";

export const analytics = {
  websiteId: "f7a34248-d8a1-4317-8fdc-fbcbff7c4fab",
  domains: siteDomain,
};

export const hero = {
  eyebrow: "Oasis Creative Studios",
  headline: "A place of refreshing, when so much online feels the same.",
  sub: "We create a digital presence as good as your work in person.",
};

export const homeTitle = "Oasis Creative Studios | A place of refreshing, when so much online feels the same";
export const homeDescription =
  "We build your website, keep you easy to find in search, make cinematic videos, and plan what comes next. A studio in Somers, Connecticut.";

export const story = {
  eyebrow: "Our story",
  headline: "Why we’re called Oasis",
  paragraphs: [
    "Oasis is a place of refreshing in the middle of a desert. That is the feeling we want people to get from the work.",
    "Too much of the web is either flashy or pulled from a template, and it all starts to look the same. Your work in person is already better than that. Online should match it: clear, and cared for.",
    "Oasis Creative Studios is based in Somers, Connecticut. We build custom websites, help you show up in search, make short cinematic videos, and write a plan for what comes next. We work with independent service businesses first: shops, trades, clinics, salons, and teams like them.",
    "The aim is simple. People should leave the work feeling clearer, and a little more inspired about what is possible.",
  ],
  bio: "Zach Mesa started Oasis in Somers, Connecticut. He grew up on Guam, and his background is in product design and web design. He founded the studio so businesses could have work that feels considered and refreshing, and so there would also be a place for nonprofits and ministries to come for the same kind of care.",
  nonprofit:
    "We also have a heart to serve nonprofits and ministries, and to do work that helps them make a difference. They are part of who we are here for, not an afterthought. When the fit is right, we help them show up clearly, so they can spend more of their energy on the people they serve. The way we work is the same: we do the work, and we do not hand them another job.",
  photo: { src: "/about/zach", widths: [480, 700], width: 700, height: 875, alt: "Zach Mesa, who started Oasis" },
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
    line: "Built for you, not pulled from a template. Hosted and cared for after launch.",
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
    line: "A clear plan for your website, search, and social.",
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
  { value: 100, suffix: "%", label: "Custom code", detail: "Every site is written by hand. No templates, no page builders." },
];

export const ctaBand = {
  headline: "Start with a conversation.",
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
