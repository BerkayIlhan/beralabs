import type { MetadataRoute } from "next";
import { company } from "@/lib/site";
import { url, pageIds } from "@/lib/home/locales";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!company.origin) return [];
  const origin = company.origin;
  return pageIds.flatMap((page) => {
    const languages = { nl: origin + url("nl", page), en: origin + url("en", page) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
