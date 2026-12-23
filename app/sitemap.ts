import type { MetadataRoute } from "next";
import { product } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/shop`, priority: 0.9, images: product.photos.map((p) => `${site.url}${p.src}`) },
    { url: `${site.url}/about`, priority: 0.6 },
    { url: `${site.url}/contact`, priority: 0.6 },
  ];
}
