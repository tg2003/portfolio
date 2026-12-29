"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clapperboard, Youtube } from "lucide-react";
import { getVideosByCategory } from "@/data/videos";
import { getSocialLink } from "@/data/socialLinks";
import { VideoEmbedCard } from "@/components/VideoEmbedCard";

const veVideos = getVideosByCategory("video-editor");
const veStandard = veVideos.filter((v) => v.format === "standard");
const veShorts = veVideos.filter((v) => v.format === "short");

export function VideoEditorSection() {
  const youtubeChannel = getSocialLink("youtube");

  return (
    <section
      id="video-editor"
      className="relative bg-charcoal-deep text-white border-b border-charcoal-border overflow-x-clip"
    >
      {/* Subtle dark architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] opacity-40"
      >
        <div className="absolute inset-y-0 left-5 sm:left-8 lg:left-12 w-px bg-white/[0.05]" />
        <div className="absolute inset-y-0 right-5 sm:right-8 lg:right-12 w-px bg-white/[0.05]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-charcoal-border">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>Selected Edits & Shorts</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.4rem,5vw,4.2rem)]">
              Video Editor
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[58ch]">
              A media-first showcase of selected video edits, pacing, and color
              grading—combining horizontal long-form cuts with vertical Shorts.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 border border-charcoal-border bg-charcoal-soft text-white/85">
              <Clapperboard className="w-3.5 h-3.5 text-orange-primary" aria-hidden="true" />
              <span>Video Editing & Color Grading</span>
            </span>
            {youtubeChannel && (
              <a
                href={youtubeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-orange-primary text-white px-4 py-2 text-xs font-mono uppercase tracking-wider hover:bg-white hover:text-charcoal transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
                <span>YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Unified compact gallery — 2 horizontal edits + 2 vertical shorts cleanly aligned */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {veStandard.map((video) => (
            <div key={video.id} className="lg:col-span-1 min-w-0">
              <VideoEmbedCard video={video} />
            </div>
          ))}
          {veShorts.map((video) => (
            <div key={video.id} className="lg:col-span-1 max-w-[260px] w-full mx-auto md:mx-0 min-w-0">
              <VideoEmbedCard video={video} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
