import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url + "/", changeFrequency: "monthly", priority: 1 },
    { url: SITE.url + "/browse/", changeFrequency: "monthly", priority: 0.9 },
    { url: SITE.url + "/about/", changeFrequency: "monthly", priority: 0.7 },
    { url: SITE.url + "/guidelines/", changeFrequency: "monthly", priority: 0.5 },
  ];
}
