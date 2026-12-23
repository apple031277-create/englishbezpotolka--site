export const dynamic = "force-static";

export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/studio" },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
