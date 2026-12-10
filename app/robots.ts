import type { MetadataRoute } from "next";

const site = new URL(process.env.SITE_URL || "https://synestharium.com").origin;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/dashboard", "/community", "/learn", "/library", "/spaces", "/works", "/edition", "/chat"] },
    sitemap: site + "/sitemap.xml",
  };
}
