"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type ProductCarouselProps = {
  children: ReactNode;
  count: number;
};

export function ProductCarousel({ children, count }: ProductCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let frame = 0;

    function updateActiveCard() {
      const currentScroller = scrollerRef.current;
      if (!currentScroller) return;

      const cards = Array.from(currentScroller.children) as HTMLElement[];
      if (cards.length === 0) return;

      const current = cards.reduce(
        (closest, card, index) => {
          const distance = Math.abs(card.offsetLeft - currentScroller.scrollLeft);
          return distance < closest.distance ? { distance, index } : closest;
        },
        { distance: Number.POSITIVE_INFINITY, index: 0 }
      );

      setActiveIndex(current.index);
    }

    function onScroll() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveCard);
    }

    updateActiveCard();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateActiveCard);

    return () => {
      window.cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, []);

  function goToCard(index: number) {
    const scroller = scrollerRef.current;
    const card = scroller?.children.item(index) as HTMLElement | null;
    if (!scroller || !card) return;

    scroller.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth"
    });
  }

  return (
    <div className="product-carousel">
      <div className="product-grid" ref={scrollerRef}>
        {children}
      </div>

      <div className="product-carousel-dots" aria-label="Loan product carousel position">
        {Array.from({ length: count }, (_, index) => (
          <button
            type="button"
            key={index}
            className={index === activeIndex ? "is-active" : undefined}
            aria-label={`Show loan product ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => goToCard(index)}
          />
        ))}
      </div>
    </div>
  );
}
