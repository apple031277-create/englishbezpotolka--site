export const dynamic = "force-static";

export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://englishbezpotolka.ru";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/studio" },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
