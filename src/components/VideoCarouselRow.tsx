"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioVideo } from "@/data/videos";
import { VideoEmbedCard } from "@/components/VideoEmbedCard";

interface VideoCarouselRowProps {
  videos: PortfolioVideo[];
  /** "standard" shows 4 across on desktop; "short" shows 5 across on desktop */
  variant: "standard" | "short";
  ariaLabel: string;
}

export function VideoCarouselRow({
  videos,
  variant,
  ariaLabel,
}: VideoCarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", onResize);
    };
  }, [updateScrollState, videos.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = firstCard
      ? firstCard.offsetWidth + 16
      : Math.max(260, el.clientWidth * 0.7);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  // Compact responsive sizing:
  // - Standard (16:9): 4 visible across on desktop
  // - Shorts (9:16): 5 visible across on desktop
  const cardWidthClass =
    variant === "short"
      ? "w-[62vw] max-w-[230px] sm:w-[calc((100%-28px)/3)] md:w-[calc((100%-42px)/4)] lg:w-[calc((100%-56px)/5)]"
      : "w-[80vw] max-w-[320px] sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)]";

  return (
    <div className="relative group/row min-w-0">
      {/* Side-mounted Go Left button (marked edge area) */}
      <button
        type="button"
        onClick={() => scrollByStep(-1)}
        disabled={!canPrev}
        aria-label={`Scroll ${ariaLabel} left`}
        className={`absolute left-1 sm:-left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-white/25 bg-charcoal/80 backdrop-blur-xl text-white shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-200 hover:bg-orange-primary hover:border-orange-primary hover:scale-105 cursor-pointer ${
          canPrev ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Side-mounted Go Right button (marked edge area) */}
      <button
        type="button"
        onClick={() => scrollByStep(1)}
        disabled={!canNext}
        aria-label={`Scroll ${ariaLabel} right`}
        className={`absolute right-1 sm:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-white/25 bg-charcoal/80 backdrop-blur-xl text-white shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-200 hover:bg-orange-primary hover:border-orange-primary hover:scale-105 cursor-pointer ${
          canNext ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Subtle keyboard hint */}
      <div className="flex justify-end mb-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey hidden sm:inline">
          Use ← → keys or arrows
        </span>
      </div>

      {/* Keyboard-navigable horizontal snap row */}
      <div
        ref={scrollerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        role="region"
        aria-label={ariaLabel}
        className={`video-row-scroll flex items-stretch overflow-x-auto snap-x snap-mandatory pb-3 pt-1 outline-none focus-visible:ring-1 focus-visible:ring-orange-primary/70 ${
          variant === "short" ? "gap-3.5" : "gap-4"
        }`}
      >
        {videos.map((video) => (
          <div
            key={video.id}
            data-carousel-card
            className={`shrink-0 snap-start min-w-0 flex ${cardWidthClass}`}
          >
            <VideoEmbedCard video={video} className="w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
