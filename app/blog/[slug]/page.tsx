import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBlogPost, getBlogPosts } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { articleSchema } from "@/lib/structured-data";

export const revalidate = 3600;

// Each guide points to the most relevant next step for its topic.
type GuideLink = {
  href: "/products" | "/products/working-capital";
  label: string;
};

const guideProductLinks: Record<string, GuideLink> = {
  "how-to-prepare-for-a-logbook-loan": {
    href: "/products",
    label: "Compare logbook loan products"
  },
  "using-working-capital-well": {
    href: "/products/working-capital",
    label: "See the working capital loan"
  },
  "questions-to-ask-before-you-borrow": {
    href: "/products",
    label: "Browse logbook loan products"
  }
};

export async function generateStaticParams() {
  const blogPosts = await getBlogPosts();
  return blogPosts.map((post) => ({ slug: post.slug }));
}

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

  const nextStep = guideProductLinks[post.slug];

  return (
    <main id="main-content">
      <SiteHeader />

      <JsonLd data={articleSchema(post)} />

      <section className="section blog-detail-section">
        <div className="shell blog-detail-shell">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` }
            ]}
          />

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
              <Image
                src={post.heroImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 980px) 100vw, 900px"
              />
            </div>

            <div className="blog-detail-content">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell blog-detail-shell">
          <div className="panel blog-next-steps">
            <p className="eyebrow">Next steps</p>
            <h2 className="section-title">Put this guide to work.</h2>
            <p className="feature-copy">
              Check an indicative repayment, compare the loan products that fit your need, and read
              the answers to common borrowing questions before you apply.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#calculator">
                Check your repayment estimate
              </Link>
              {nextStep ? (
                <Link className="button-ghost" href={nextStep.href}>
                  {nextStep.label}
                </Link>
              ) : null}
              <Link className="button-ghost" href="/faq">
                Read the loan FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
