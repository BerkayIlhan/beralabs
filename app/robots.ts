import type { MetadataRoute } from "next";
import { company } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return company.origin
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: company.origin + "/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
