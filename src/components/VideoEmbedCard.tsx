"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Film } from "lucide-react";
import type { PortfolioVideo } from "@/data/videos";

interface VideoEmbedCardProps {
  video: PortfolioVideo;
  theme?: "light" | "dark";
  index?: number;
}

export function VideoEmbedCard({
  video,
  theme = "light",
  index = 0,
}: VideoEmbedCardProps) {
  const isShort = video.format === "short";
  const displayTitle = video.title ?? video.label;
  const isDark = theme === "dark";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.24) }}
      className={`group flex flex-col border transition-colors ${
        isDark
          ? "bg-charcoal-soft border-charcoal-border hover:border-orange-primary"
          : "bg-white border-[#d6ccc0] hover:border-orange-primary"
      }`}
    >
      {/* Responsive iframe container matching real video aspect ratio */}
      <div
        className={`relative w-full overflow-hidden ${
          isShort ? "aspect-[9/16]" : "aspect-video"
        } ${isDark ? "bg-black" : "bg-charcoal"}`}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&modestbranding=1`}
          title={`${displayTitle} — Tharinda Gimhana`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>

      {/* Metadata footer & direct YouTube fallback */}
      <div className="p-3.5 sm:p-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                isDark ? "text-orange-primary" : "text-orange-primary"
              }`}
            >
              {isShort ? "9:16 Short" : "16:9 Video"}
            </span>
            {video.alsoListedIn && (
              <span
                className={`inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 border ${
                  isDark
                    ? "border-white/20 text-muted-grey"
                    : "border-[#d6ccc0] text-ink-secondary"
                }`}
              >
                <Film className="w-2.5 h-2.5" aria-hidden="true" />
                Dual Category
              </span>
            )}
          </div>
          <h4
            className={`font-display font-bold text-sm sm:text-base tracking-tight truncate ${
              isDark ? "text-white" : "text-charcoal"
            }`}
          >
            {displayTitle}
          </h4>
        </div>

        <a
          href={video.canonicalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${displayTitle} on YouTube`}
          title="Open directly on YouTube (if embed is restricted)"
          className={`shrink-0 w-8 h-8 flex items-center justify-center border transition-colors ${
            isDark
              ? "border-white/20 text-white hover:bg-orange-primary hover:border-orange-primary"
              : "border-[#d6ccc0] text-charcoal hover:bg-orange-primary hover:border-orange-primary hover:text-white"
          }`}
        >
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
