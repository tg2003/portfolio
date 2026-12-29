"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { PortfolioVideo } from "@/data/videos";

interface VideoEmbedCardProps {
  video: PortfolioVideo;
  className?: string;
}

export function VideoEmbedCard({
  video,
  className = "",
}: VideoEmbedCardProps) {
  const isShort = video.format === "short";
  const displayTitle = video.title ?? video.label;
  const [playing, setPlaying] = useState(false);

  const primaryThumb = isShort
    ? `https://i.ytimg.com/vi/${video.videoId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`;
  const fallbackThumb = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;

  const [thumbSrc, setThumbSrc] = useState(primaryThumb);

  const handleImgLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // YouTube returns a 120x90 gray placeholder when maxresdefault does not exist
    if (img.naturalWidth <= 120 && thumbSrc !== fallbackThumb) {
      setThumbSrc(fallbackThumb);
    }
  };

  const handleImgError = () => {
    if (thumbSrc !== fallbackThumb) {
      setThumbSrc(fallbackThumb);
    }
  };

  return (
    <article
      className={`group flex flex-col min-w-0 bg-charcoal-soft border border-charcoal-border hover:border-orange-primary transition-all duration-300 ${
        playing ? "" : "hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.42)]"
      } ${className}`}
    >
      {/* Responsive media frame — facade image swaps cleanly to full 100% iframe */}
      <div
        className={`relative w-full min-w-0 overflow-hidden bg-black ${
          isShort ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${displayTitle} — Tharinda Gimhana`}
            width="100%"
            height="100%"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${displayTitle}`}
            className="relative block w-full h-full p-0 border-0 bg-black cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange-primary"
          >
            <img
              src={thumbSrc}
              alt={displayTitle}
              loading="lazy"
              onLoad={handleImgLoad}
              onError={handleImgError}
              className="block w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
            {/* Subtle dark scrim for play button legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 transition-opacity duration-300 group-hover:from-black/40" />

            {/* Centered orange play button */}
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="w-11 h-11 rounded-full bg-charcoal/85 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:bg-orange-primary group-hover:border-orange-primary group-hover:scale-110">
                <Play className="w-4 h-4 fill-current translate-x-[1px]" />
              </span>
            </span>

            {/* Minimal corner format badge */}
            <span className="pointer-events-none absolute top-2 left-2 bg-charcoal/80 backdrop-blur-xs border border-white/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/90">
              {isShort ? "Short" : "Video"}
            </span>
          </button>
        )}
      </div>

      {/* Compact card footer */}
      <div className="p-3 flex items-start justify-between gap-2.5 flex-1">
        <div className="min-w-0 flex-1">
          <h4 className="font-display font-semibold text-[13px] sm:text-sm leading-snug tracking-tight text-white line-clamp-2 group-hover:text-orange-primary transition-colors">
            {displayTitle}
          </h4>
        </div>

        <a
          href={video.canonicalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${displayTitle} on YouTube`}
          title="Open directly on YouTube"
          className="shrink-0 w-7 h-7 flex items-center justify-center border border-white/15 text-white/80 hover:bg-orange-primary hover:border-orange-primary hover:text-white transition-colors"
        >
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
