"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Youtube } from "lucide-react";
import { getVideosByCategory } from "@/data/videos";
import { getSocialLink } from "@/data/socialLinks";
import { VideoEmbedCard } from "@/components/VideoEmbedCard";

type FilterTab = "all" | "standard" | "short";

const cctVideos = getVideosByCategory("content-creator-tutor");
const standardVideos = cctVideos.filter((v) => v.format === "standard");
const shortVideos = cctVideos.filter((v) => v.format === "short");

const tabs: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "All", count: cctVideos.length },
  { id: "standard", label: "Standard Videos", count: standardVideos.length },
  { id: "short", label: "Shorts", count: shortVideos.length },
];

const pillars = [
  "MotivIT Educational Brand",
  "A/L ICT Teaching",
  "Online Seminars",
  "Social Media Management",
  "Digital Marketing",
];

export function ContentCreatorSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const youtubeChannel = getSocialLink("youtube");

  const showStandard = activeTab === "all" || activeTab === "standard";
  const showShorts = activeTab === "all" || activeTab === "short";

  return (
    <section
      id="content-creator-tutor"
      className="relative bg-white text-charcoal border-b border-[#ddd4c9]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#e2d9cf]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
              <span className="w-6 h-px bg-orange-primary" />
              <span>03 / MotivIT & Teaching</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.3rem,5vw,4.1rem)]">
              Content Creator & Tutor
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary max-w-[60ch]">
              Sharing Advanced Level ICT lessons, online seminars, and digital
              learning content through{" "}
              <strong className="text-charcoal font-semibold">MotivIT</strong>—
              supported by social media content planning, management, and
              digital marketing.
            </p>
          </motion.div>

          {youtubeChannel && (
            <motion.a
              href={youtubeChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="self-start lg:self-end inline-flex items-center gap-2.5 bg-orange-primary text-white px-5 py-3 text-xs font-mono uppercase tracking-wider hover:bg-charcoal transition-colors group"
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              <span>Visit MotivIT ({youtubeChannel.handle})</span>
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </motion.a>
          )}
        </div>

        {/* Focus Strip + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-7">
          <div className="flex flex-wrap gap-2">
            {pillars.map((pillar) => (
              <span
                key={pillar}
                className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 border border-[#e0d6cb] bg-offwhite text-charcoal"
              >
                {pillar}
              </span>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Filter educational videos"
            className="flex items-center gap-1 border border-[#d6ccc0] bg-offwhite p-1 self-start md:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : "text-ink-secondary hover:text-charcoal"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cct-filter-bg"
                      className="absolute inset-0 bg-charcoal"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} ({String(tab.count).padStart(2, "0")})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-category transparency note */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-l-2 border-orange-primary bg-offwhite px-4 py-3 text-xs sm:text-sm text-ink-secondary">
          <span>
            Note: 2 videos listed under both headings in{" "}
            <code className="font-mono text-xs text-charcoal">links.txt</code>{" "}
            are highlighted in the{" "}
            <strong className="text-charcoal font-medium">Video Editor</strong>{" "}
            section below to avoid duplicate embeds.
          </span>
          <a
            href="#video-editor"
            className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-orange-primary hover:text-charcoal transition-colors whitespace-nowrap"
          >
            <span>Jump to Video Editor</span>
            <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Standard 16:9 Videos */}
        {showStandard && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-charcoal flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-primary" />
                Standard Videos — 16:9 ({standardVideos.length})
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey hidden sm:inline">
                Neutral labels until titles are added in videos.ts
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {standardVideos.map((video, idx) => (
                <VideoEmbedCard
                  key={video.id}
                  video={video}
                  theme="light"
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* Vertical 9:16 Shorts */}
        {showShorts && (
          <div className={showStandard ? "mt-16 space-y-6" : "space-y-6"}>
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-charcoal flex items-center gap-2">
                <span className="w-2 h-2 bg-charcoal" />
                YouTube Shorts — 9:16 ({shortVideos.length})
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey hidden sm:inline">
                Vertical responsive framing
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {shortVideos.map((video, idx) => (
                <VideoEmbedCard
                  key={video.id}
                  video={video}
                  theme="light"
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
