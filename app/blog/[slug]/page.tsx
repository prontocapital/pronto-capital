import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts, getBlogPost } from "@/data/blog-posts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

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
