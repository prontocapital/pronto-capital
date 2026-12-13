"use client";

import { useEffect, useState } from "react";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
};

/**
 * Decorative hero video.
 *
 * - Never renders during SSR, so the optimized poster image is the LCP paint.
 * - Skips autoplay entirely when the visitor asks for reduced motion or is on
 *   a metered / slow connection; the static hero image stays visible instead.
 * - Uses preload="none" so the 2.4 MB file is only fetched when playback starts.
 */
export function HeroVideo({
  src,
  poster
}: {
  src: string;
  poster: string;
}) {
  const [canAutoplay, setCanAutoplay] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 981px)").matches;
    const connection = (navigator as NavigatorWithConnection).connection;
    const saveData = connection?.saveData === true;
    const slowConnection = /(^|-)2g$/.test(connection?.effectiveType ?? "");

    // Only autoplay on larger screens with a healthy connection. Mobile keeps
    // the static image, which protects the <1 MB initial-transfer budget.
    setCanAutoplay(isDesktop && !reduceMotion && !saveData && !slowConnection);
  }, []);

  if (!canAutoplay) {
    return null;
  }

  return (
    <video
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
