"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Sparkles } from "lucide-react";
import { educationTimeline } from "@/data/education";
import { achievements } from "@/data/achievements";

export function AboutTimeline() {
  return (
    <section
      id="about"
      className="relative bg-charcoal text-white border-b border-charcoal-border"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: About summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>About & Education</span>
            </div>

            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2.2rem,4.5vw,3.6rem)]">
              Code, Education
              <span className="block text-orange-primary">& Visual Craft.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-white/75 max-w-[54ch]">
              <p>
                I am <strong className="text-white font-semibold">Tharinda Gimhana</strong>,
                a <strong className="text-white font-semibold">B.ICT (Hons.) undergraduate at the University of Ruhuna</strong>{" "}
                and a <strong className="text-white font-semibold">Full Stack Developer</strong> building clean, purposeful web experiences.
              </p>
              <p>
                Beyond software engineering, I create educational resources and
                lead Advanced Level ICT teaching through{" "}
                <strong className="text-white font-semibold">MotivIT</strong>,
                alongside video editing, color grading, social media management,
                and digital marketing. I also use Adobe Lightroom as a supporting
                photo-editing skill.
              </p>
            </div>

            <div className="grid grid-cols-3 border border-charcoal-border bg-charcoal-soft">
              <div className="p-4 border-r border-charcoal-border">
                <p className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  03
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey mt-1">
                  Core Pillars
                </p>
              </div>
              <div className="p-4 border-r border-charcoal-border">
                <p className="font-display font-extrabold text-xl sm:text-2xl text-orange-primary">
                  19
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey mt-1">
                  YouTube Videos
                </p>
              </div>
              <div className="p-4">
                <p className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  ICT
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey mt-1">
                  Ruhuna Hons.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Vertical timeline + editable achievements */}
          <div className="lg:col-span-7 space-y-10">
            <div className="relative pl-8 sm:pl-10 space-y-7">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[13px] top-2 bottom-2 w-px bg-charcoal-border"
              />

              {educationTimeline.map((entry, index) => (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative bg-charcoal-soft border border-charcoal-border p-6 sm:p-8 hover:border-orange-primary transition-colors"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[35px] top-8 w-5 h-5 bg-charcoal border-2 border-orange-primary flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-primary" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-orange-primary">
                      {entry.type === "Education" ? (
                        <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {entry.type}
                    </span>

                    {entry.period ? (
                      <span className="font-mono text-xs text-muted-grey">
                        {entry.period}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
                        Ongoing
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white">
                        {entry.institution}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-grey mt-1">
                        {entry.program}
                      </p>
                    </div>
                    {entry.id === "motivit-initiative" && (
                      <div className="shrink-0 bg-charcoal border border-charcoal-border px-3.5 py-2.5 flex items-center">
                        <img
                          src="/images/motivit-logo-white.png"
                          alt="MotivIT YouTube channel logo"
                          className="h-6 sm:h-7 w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-white/75 mt-4">
                    {entry.summary}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* Achievements area — strictly data-driven */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="border border-dashed border-charcoal-border bg-charcoal-deep/60 p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white mb-3">
                <Award className="w-4 h-4 text-orange-primary" aria-hidden="true" />
                <span>Achievements & Milestones</span>
              </div>

              {achievements.length > 0 ? (
                <ul className="divide-y divide-charcoal-border">
                  {achievements.map((item) => (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display font-semibold text-base text-white">
                          {item.title}
                        </span>
                        {item.year && (
                          <span className="font-mono text-xs text-muted-grey">
                            {item.year}
                          </span>
                        )}
                      </div>
                      {item.organization && (
                        <p className="font-mono text-xs text-orange-primary mt-0.5">
                          {item.organization}
                        </p>
                      )}
                      {item.description && (
                        <p className="text-sm text-white/70 mt-1">
                          {item.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-white/65 leading-relaxed">
                  Add verified achievements, certifications, or milestones
                  anytime in{" "}
                  <code className="font-mono text-xs bg-charcoal-soft px-1.5 py-0.5 border border-charcoal-border text-white/90">
                    src/data/achievements.ts
                  </code>
                  .
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
