import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBlogPost } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: "Article not found", robots: { index: false, follow: true } };
  }

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    image: post.heroImage,
    imageAlt: post.title
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <SiteHeader />

      <section className="section blog-detail-section">
        <div className="shell blog-detail-shell">
          <a className="blog-back-link" href="/blog">
            Back to blog
          </a>

          <article className="blog-detail-card">
            <div className="blog-detail-header">
              <div className="blog-meta">
                <span>{post.category}</span>
                <span>{post.publishedAt}</span>
                <span>{post.readTime}</span>
              </div>
              <h1 className="blog-detail-title">{post.title}</h1>
              <p className="lede">{post.excerpt}</p>
            </div>

            <div className="blog-detail-image">
              <img src={post.heroImage} alt={post.title} loading="lazy" />
            </div>

            <div className="blog-detail-content">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
