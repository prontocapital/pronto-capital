import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBlogPosts } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Borrowing and Business Insights",
  description:
    "Practical guides on preparing for a logbook loan, using working capital well and making confident borrowing decisions in Uganda.",
  path: "/blog"
});

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media blog-hero-media">
          <div className="shell page-hero-content">
            <Breadcrumbs
              tone="light"
              items={[
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" }
              ]}
            />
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
                <Link className="blog-card-media" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                  />
                </Link>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="feature-copy">{post.excerpt}</p>
                  <Link className="blog-link" href={`/blog/${post.slug}`}>
                    Read {post.title}
                  </Link>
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
