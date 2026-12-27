export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${path}`;
}

// Shared view-transition name for an offer's title, from its page path ("/websites/" -> "offer-websites").
export function vtOfferName(path: string): string {
  return `offer-${path.replace(/^\/|\/$/g, "").replace(/[^a-z0-9-]/gi, "-")}`;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
