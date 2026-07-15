import type { MetadataRoute } from "next";
import { services, locations, guides } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/estimate", "/projects", "/before-after", "/about", "/contact", "/privacy"];
  const dynamic = [
    ...services.map((item) => `/services/${item.slug}`),
    ...locations.map((item) => `/locations/${item.slug}`),
    ...guides.map((item) => `/guides/${item.slug}`),
  ];
  return [...paths, ...dynamic].map((path) => ({ url: `${site.url}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
