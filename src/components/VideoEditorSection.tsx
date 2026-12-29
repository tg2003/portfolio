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
      className="relative bg-charcoal text-white overflow-hidden"
    >
      {/* Subtle dark architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] opacity-40"
      >
        <div className="absolute inset-y-0 left-5 sm:left-8 lg:left-12 w-px bg-white/[0.06]" />
        <div className="absolute inset-y-0 right-5 sm:right-8 lg:right-12 w-px bg-white/[0.06]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>04 / Selected Edits & Shorts</span>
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
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 border border-white/20 text-white/85">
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

        {/* Standard 16:9 Editing Samples */}
        <div className="mt-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white/90 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-primary" />
              Featured Editing Samples — 16:9 ({veStandard.length})
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
              Also listed in Content Creator & Tutor
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {veStandard.map((video, idx) => (
              <VideoEmbedCard
                key={video.id}
                video={video}
                theme="dark"
                index={idx}
              />
            ))}
          </div>
        </div>

        {/* Vertical 9:16 Editing Shorts */}
        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-orange-primary">
              Vertical Edits — 9:16 ({veShorts.length})
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight">
              Short-Form Cuts Built for Retention.
            </h3>
            <p className="text-sm leading-relaxed text-white/70">
              Both Shorts from the video editing list in{" "}
              <code className="font-mono text-xs text-white/90">links.txt</code>{" "}
              are presented in native vertical 9:16 frames with direct YouTube
              links.
            </p>
            <div className="pt-2 border-t border-white/10">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
                Editing Software
              </p>
              <p className="text-xs text-white/65 mt-1">
                Update specific editing tools (e.g. Premiere Pro, DaVinci
                Resolve, CapCut) inside{" "}
                <code className="font-mono text-[11px] text-white/90">
                  src/data/skills.ts
                </code>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[680px]">
            {veShorts.map((video, idx) => (
              <VideoEmbedCard
                key={video.id}
                video={video}
                theme="dark"
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
