"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Youtube } from "lucide-react";
import { getVideosByCategory } from "@/data/videos";
import { getSocialLink } from "@/data/socialLinks";
import { VideoCarouselRow } from "@/components/VideoCarouselRow";

type FilterTab = "all" | "standard" | "short";

const cctVideos = getVideosByCategory("content-creator-tutor");
const standardVideos = cctVideos.filter((v) => v.format === "standard");
const shortVideos = cctVideos.filter((v) => v.format === "short");

const tabs: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "All", count: cctVideos.length },
  { id: "standard", label: "Videos", count: standardVideos.length },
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
      className="relative bg-charcoal text-white border-b border-charcoal-border overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-charcoal-border">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>MotivIT & Teaching</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.3rem,5vw,4.1rem)]">
              Content Creator & Tutor
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[60ch]">
              Sharing Advanced Level ICT lessons, online seminars, and digital
              learning content through{" "}
              <strong className="text-white font-semibold">MotivIT</strong>—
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
              className="self-start lg:self-end inline-flex items-center gap-2.5 bg-orange-primary text-white px-5 py-3 text-xs font-mono uppercase tracking-wider hover:bg-white hover:text-charcoal transition-colors group"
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
                className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 border border-charcoal-border bg-charcoal-soft text-white/85"
              >
                {pillar}
              </span>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Filter educational videos"
            className="flex items-center gap-1 border border-charcoal-border bg-charcoal-soft p-1 self-start md:self-auto"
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
                      : "text-muted-grey hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cct-filter-bg"
                      className="absolute inset-0 bg-orange-primary"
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

        {/* Unified compact horizontal rows (4-across 16:9, 5-across Shorts) */}
        <div className="space-y-8 mt-2">
          {showStandard && (
            <VideoCarouselRow
              videos={standardVideos}
              variant="standard"
              ariaLabel="MotivIT educational videos"
            />
          )}
          {showShorts && (
            <VideoCarouselRow
              videos={shortVideos}
              variant="short"
              ariaLabel="MotivIT educational shorts"
            />
          )}
        </div>
      </div>
    </section>
  );
}
