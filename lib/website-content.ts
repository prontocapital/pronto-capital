import { query } from "@/lib/db";
import type { LoanProduct } from "@/scripts/content-seeds/loan-products";
import type { FaqItem } from "@/scripts/content-seeds/faqs";
import type { BlogPost } from "@/scripts/content-seeds/blog-posts";
import type { GalleryImage } from "@/scripts/content-seeds/gallery-images";

export type { LoanProduct, FaqItem, BlogPost, GalleryImage };

type WebsiteContent = {
  loanProducts: LoanProduct[];
  faqs: FaqItem[];
  blogPosts: BlogPost[];
  galleryImages: GalleryImage[];
};

async function getWebsiteContent<K extends keyof WebsiteContent>(
  key: K
): Promise<WebsiteContent[K]> {
  let result;

  try {
    result = await query<{ payload: WebsiteContent[K] }>(
      "select payload from public.website_content where key = $1 limit 1",
      [key]
    );
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "42P01") {
      throw new Error("Database not migrated. Run `npm run db:migrate`.");
    }
    throw error;
  }

  const payload = result.rows[0]?.payload;
  if (!Array.isArray(payload) || payload.length === 0) {
    throw new Error(`Website content is missing or empty: ${key}`);
  }

  return payload;
}

export function getLoanProducts() {
  return getWebsiteContent("loanProducts");
}

export function getFaqItems() {
  return getWebsiteContent("faqs");
}

export function getBlogPosts() {
  return getWebsiteContent("blogPosts");
}

export async function getBlogPost(slug: string) {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug);
}

export function getGalleryImages() {
  return getWebsiteContent("galleryImages");
}
