import { canUseDatabaseReadFallback, query } from "@/lib/db";
import { loanProducts, type LoanProduct } from "@/scripts/content-seeds/loan-products";
import { faqItems, type FaqItem } from "@/scripts/content-seeds/faqs";
import { blogPosts, type BlogPost } from "@/scripts/content-seeds/blog-posts";
import { galleryImages, type GalleryImage } from "@/scripts/content-seeds/gallery-images";

export type { LoanProduct, FaqItem, BlogPost, GalleryImage };

type WebsiteContent = {
  loanProducts: LoanProduct[];
  faqs: FaqItem[];
  blogPosts: BlogPost[];
  galleryImages: GalleryImage[];
};

const defaultWebsiteContent: WebsiteContent = {
  loanProducts,
  faqs: faqItems,
  blogPosts,
  galleryImages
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
    if (canUseDatabaseReadFallback(error)) {
      return defaultWebsiteContent[key];
    }
    throw error;
  }

  const payload = result.rows[0]?.payload;
  if (!Array.isArray(payload) || payload.length === 0) {
    return defaultWebsiteContent[key];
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
