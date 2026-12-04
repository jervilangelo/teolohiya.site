import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/moderate", "/my-listings", "/sell", "/login"],
      },
    ],
    sitemap: SITE.url + "/sitemap.xml",
  };
}