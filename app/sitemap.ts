import type { MetadataRoute } from "next";
import { activeThemes, archive } from "@/lib/archive";

// Public pages only. The members' workspace is not indexed (see app/(member)/layout.tsx).
const site = new URL(process.env.SITE_URL || "https://synestharium.com").origin;

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/transmissions", "/transmissions/sources", "/archive", "/collective", "/membership"].map((path) => ({ url: site + path }));
  const themes = activeThemes.map((theme) => ({ url: site + "/archive/themes/" + theme.id }));
  const works = archive.filter((entry) => !entry.members).map((entry) => ({
    url: site + entry.href,
    ...(entry.published ? { lastModified: entry.published } : {}),
  }));
  return [...fixed, ...themes, ...works];
}
