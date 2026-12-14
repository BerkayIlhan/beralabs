import type { ProductId } from "../site";
export type Locale = "nl" | "en";
export const concepts = ["salon", "motor", "coach"] as const;
export type Concept = (typeof concepts)[number];
export type SoftwareId = Exclude<ProductId, "websites">;
export const paths = {
  home: "/",
  products: "/products",
  websites: "/products/websites",
  core: "/products/core",
  pulse: "/products/pulse",
  "voice-ai": "/products/voice-ai",
  salon: "/industries/salons-beauty",
  motor: "/industries/automotive-detailing",
  coach: "/industries/sport-coaching",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} satisfies Record<
  ProductId | Concept | "home" | "about" | "contact" | "privacy" | "terms" | "products",
  string
>;
export type PageId = keyof typeof paths;
export const pageIds = Object.keys(paths) as PageId[];
export function url(lang: Locale, page: PageId) {
  return lang === "nl" ? paths[page] : page === "home" ? "/en" : "/en" + paths[page];
}
export function contact(lang: Locale, id: ProductId | Concept) {
  return (
    url(lang, "contact") + "?" + (concepts.some((c) => c === id) ? "industry" : "product") + "=" + id
  );
}
