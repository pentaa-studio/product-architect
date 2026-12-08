import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { blogPath, getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = (["fr", "en"] as const).flatMap((lang) =>
    getPosts(lang).map((p) => ({ url: `${SITE_URL}${blogPath(lang, p.slug)}`, lastModified: p.date })),
  );
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}${blogPath("fr")}` },
    { url: `${SITE_URL}${blogPath("en")}` },
    ...posts,
  ];
}
