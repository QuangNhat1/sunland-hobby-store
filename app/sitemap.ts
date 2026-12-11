import type { MetadataRoute } from "next";
import { isGroup, members, products, taxonomy } from "../data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL;
  if (!base) return [];
  const groups = Object.keys(taxonomy).filter(isGroup);
  const paths = ["/", "/products", "/new-arrivals", "/about", "/contact", "/policies",
    ...products.map(({slug}) => `/products/${slug}`),
    ...groups.flatMap((group) => [`/${group}`, ...taxonomy[group].filter(({slug}) => members(group, slug).length).map(({slug}) => `/${group}/${slug}`)])];
  return paths.map((path) => ({url: new URL(path, base).href}));
}
