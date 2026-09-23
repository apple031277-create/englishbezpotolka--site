import { client } from "@/lib/sanity/client";
import { allArticleSlugsQuery, razboryAllSlugsQuery } from "@/lib/sanity/queries";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const articles = await client.fetch(allArticleSlugsQuery).catch(() => []);
  const razbory = await client.fetch(razboryAllSlugsQuery).catch(() => []);

  const staticRoutes = [
    "",
    "/blog",
    "/razbory",
    "/exams",
    "/ege",
    "/olympiads",
    "/reviews",
    "/level-up",
    "/workbook",
    "/bot",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
  }));

  const razborRoutes = razbory.map((r) => ({
    url: `${base}/razbory/${r.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...articleRoutes, ...razborRoutes];
}
