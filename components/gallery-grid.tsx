"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { GalleryImage } from "@/lib/website-content";

type Props = {
  images: GalleryImage[];
};

export function GalleryGrid({ images }: Props) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    const previousActive = (triggerRef.current ?? document.activeElement) as HTMLElement | null;
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedImage(null);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true");

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousActive?.focus();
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
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelectedImage(item);
            }}
            aria-label={`Open ${item.title}`}
            aria-haspopup="dialog"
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
                ref={dialogRef}
                className="gallery-lightbox-dialog"
                role="dialog"
                aria-modal="true"
                aria-label={selectedImage.title}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="gallery-lightbox-close"
                  aria-label="Close image preview"
                  onClick={() => setSelectedImage(null)}
                >
                  <span aria-hidden="true">×</span>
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
