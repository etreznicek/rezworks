import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { tradeSlugs } from "@/data/trades";
import { getPosts, getProjects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/projects",
    "/commissions",
    "/blog",
    "/about",
    "/faq",
    "/contact",
    ...tradeSlugs.map((slug) => `/works/${slug}`),
    ...getProjects().map((p) => `/projects/${p.slug}`),
    ...getPosts().map((p) => `/blog/${p.slug}`),
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
