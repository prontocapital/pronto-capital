import { GalleryGrid } from "@/components/gallery-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getGalleryImages } from "@/lib/website-content";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const galleryImages = await getGalleryImages();

  return (
    <main>
      <SiteHeader />

      <section className="gallery-page">
        <div className="shell gallery-page-shell">
          <div className="gallery-page-header">
            <div>
              <span className="gallery-page-kicker">Gallery</span>
              <h1 className="gallery-page-title">Pronto Capital</h1>
              <p className="gallery-page-copy">
                A glimpse into the professional image style for our team, clients, and company stories.
              </p>
            </div>
            <a className="gallery-page-link" href="/">
              Back to Home
            </a>
          </div>

          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
