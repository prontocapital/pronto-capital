import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GalleryGrid } from "@/components/gallery-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getGalleryImages } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "A look at Pronto Capital's team, clients and lending experience in Kampala, Uganda.",
  path: "/gallery"
});

export default async function GalleryPage() {
  const galleryImages = await getGalleryImages();

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="gallery-page">
        <div className="shell gallery-page-shell">
          <div className="gallery-page-header">
            <div>
              <Breadcrumbs
                items={[
                  { name: "Home", path: "/" },
                  { name: "Gallery", path: "/gallery" }
                ]}
              />
              <span className="gallery-page-kicker">Gallery</span>
              <h1 className="gallery-page-title">Pronto Capital gallery</h1>
              <p className="gallery-page-copy">
                A glimpse into the professional image style for our team, clients, and company stories.
              </p>
            </div>
            <Link className="gallery-page-link" href="/">
              Back to home
            </Link>
          </div>

          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
