"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { GalleryImage } from "@/lib/website-content";

type Props = {
  images: GalleryImage[];
};

export function GalleryGrid({ images }: Props) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((item) => (
          <button
            key={item.title}
            type="button"
            className="gallery-tile"
            onClick={() => setSelectedImage(item)}
            aria-label={`Open ${item.title}`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>

      {isMounted && selectedImage
        ? createPortal(
            <div
              className="gallery-lightbox"
              role="presentation"
              onClick={() => setSelectedImage(null)}
            >
              <div
                className="gallery-lightbox-dialog"
                role="dialog"
                aria-modal="true"
                aria-label={selectedImage.title}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="gallery-lightbox-close"
                  aria-label="Close image preview"
                  onClick={() => setSelectedImage(null)}
                >
                  ×
                </button>
                <Image
                  className="gallery-lightbox-image"
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  width={1600}
                  height={1067}
                  sizes="100vw"
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
