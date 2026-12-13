import type { MetadataRoute } from "next";
import { SITE_URL, parseContentDate } from "@/lib/seo";
import { getBlogPosts, getLoanProducts } from "@/lib/website-content";

export const revalidate = 3600;

type StaticRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const staticRoutes: StaticRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2 }
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: new URL(route.path, SITE_URL).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const productEntries: MetadataRoute.Sitemap = [];
  const postEntries: MetadataRoute.Sitemap = [];

  try {
    const [products, posts] = await Promise.all([getLoanProducts(), getBlogPosts()]);

    for (const product of products) {
      productEntries.push({
        url: new URL(`/products/${product.id}`, SITE_URL).toString(),
        changeFrequency: "monthly",
        priority: 0.8
      });
    }

    for (const post of posts) {
      postEntries.push({
        url: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
        lastModified: parseContentDate(post.publishedAt),
        changeFrequency: "yearly",
        priority: 0.6
      });
    }
  } catch {
    // If content storage is unavailable, still expose the static routes.
  }

  return [...staticEntries, ...productEntries, ...postEntries];
}
