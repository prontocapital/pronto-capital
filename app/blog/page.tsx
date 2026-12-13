import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBlogPosts } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Borrowing and Business Insights",
  description:
    "Practical guides on preparing for a logbook loan, using working capital well and making confident borrowing decisions in Uganda.",
  path: "/blog"
});

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <main>
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media blog-hero-media">
          <div className="shell page-hero-content">
            <p className="eyebrow eyebrow-light">Blog</p>
            <h1 className="section-title">Practical borrowing and business-growth insights.</h1>
            <p className="lede">
              Short articles to help clients understand preparation, repayment fit, and the
              business decisions around short-term finance.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Latest posts</p>
            <h2 className="section-title">Three simple reads to get started.</h2>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article key={post.slug} className="panel blog-card">
                <a className="blog-card-media" href={`/blog/${post.slug}`}>
                  <img src={post.heroImage} alt={post.title} loading="lazy" />
                </a>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  <p className="feature-copy">{post.excerpt}</p>
                  <a className="blog-link" href={`/blog/${post.slug}`}>
                    Read post
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
