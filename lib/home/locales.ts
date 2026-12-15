import type { ProductId } from "../site";
export type Locale = "nl" | "en";
export const concepts = ["salon", "motor", "coach"] as const;
export type Concept = (typeof concepts)[number];
export type SoftwareId = Exclude<ProductId, "websites">;
export const paths = {
  home: "/",
  products: "/products",
  pricing: "/pricing",
  websites: "/products/websites",
  core: "/products/core",
  pulse: "/products/pulse",
  echo: "/products/echo",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} satisfies Record<
  ProductId | "home" | "about" | "contact" | "privacy" | "terms" | "products" | "pricing",
  string
>;
export type PageId = keyof typeof paths;
export const pageIds = Object.keys(paths) as PageId[];
export function url(lang: Locale, page: PageId) {
  return lang === "nl" ? paths[page] : page === "home" ? "/en" : "/en" + paths[page];
}
export function contact(lang: Locale, id: ProductId | "hosting" | "flow") {
  return url(lang, "contact") + "?product=" + id;
}
