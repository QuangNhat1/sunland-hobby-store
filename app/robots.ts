import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const base = process.env.SITE_URL;
  return base ? {rules: {userAgent: "*", allow: "/"}, sitemap: new URL("/sitemap.xml", base).href}
    : {rules: {userAgent: "*", disallow: "/"}};
}
