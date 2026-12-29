"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Github, Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { getSocialLink } from "@/data/socialLinks";

export function SoftwareDeveloperSection() {
  const githubProfile = getSocialLink("github");

  return (
    <section
      id="software-developer"
      className="relative bg-charcoal-deep text-white border-b border-charcoal-border"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        {/* Section Header */}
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
              <span>Primary Focus</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.4rem,5vw,4.2rem)]">
              Software Developer
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[58ch]">
              Focused on full stack web development, maintainable frontend
              architecture, and purposeful digital tools built as a B.ICT
              (Hons.) undergraduate at the University of Ruhuna.
            </p>
          </motion.div>

          {githubProfile && (
            <motion.a
              href={githubProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="self-start lg:self-end inline-flex items-center gap-2.5 bg-orange-primary text-white px-5 py-3 text-xs font-mono uppercase tracking-wider hover:bg-white hover:text-charcoal transition-colors group"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>View GitHub Profile ({githubProfile.handle})</span>
              <ArrowUpRight
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </motion.a>
          )}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 mt-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col bg-charcoal-soft border border-charcoal-border hover:border-orange-primary hover:-translate-y-1 transition-all duration-300"
            >
              {/* Thumbnail or dark architectural placeholder frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-charcoal-border bg-black/40">
                {project.imageSrc ? (
                  <img
                    src={project.imageSrc}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full p-5 flex flex-col justify-between bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-grey">
                        {project.slotLabel}
                      </span>
                      <span className="w-7 h-7 border border-white/15 flex items-center justify-center text-orange-primary group-hover:bg-orange-primary group-hover:text-white group-hover:border-orange-primary transition-colors">
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-orange-primary">
                        <Layers className="w-3 h-3" aria-hidden="true" />
                        {project.isPlaceholder ? "Screenshot Pending" : "Preview"}
                      </span>
                      <p className="font-display font-bold text-lg text-white/90 tracking-tight leading-tight">
                        {project.isPlaceholder
                          ? "Add Project Media"
                          : project.title}
                      </p>
                    </div>
                  </div>
                )}

                {project.isPlaceholder && (
                  <span className="absolute top-3 left-3 bg-orange-primary text-white font-mono text-[9px] uppercase tracking-[0.14em] px-2 py-1">
                    Placeholder
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-xl tracking-tight text-white group-hover:text-orange-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-charcoal-border bg-charcoal text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links or clean project type footer */}
                  <div className="pt-4 border-t border-charcoal-border flex items-center justify-between gap-3">
                    {project.githubUrl || project.liveUrl ? (
                      <>
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white hover:text-orange-primary transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Repository</span>
                          </a>
                        ) : (
                          <span />
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-orange-primary hover:text-white transition-colors"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span />
                        )}
                      </>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
                        {project.metaNote ?? (project.isPlaceholder ? "Links pending" : project.slotLabel)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Editable note shown only when placeholder slots exist */}
        {projects.some((p) => p.isPlaceholder) && (
          <p className="mt-8 font-mono text-xs text-muted-grey">
            Tip: Add real project titles, tech stacks, screenshots, and GitHub
            repository links in{" "}
            <code className="bg-charcoal-soft border border-charcoal-border px-1.5 py-0.5 text-white/90">
              src/data/projects.ts
            </code>
            .
          </p>
        )}
      </div>
    </section>
  );
}
