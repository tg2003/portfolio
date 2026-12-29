"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-offwhite text-charcoal border-b border-[#ddd4c9]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#d6ccc0]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
              <span className="w-6 h-px bg-orange-primary" />
              <span>05 / Capabilities</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.3rem,5vw,4rem)]">
              Skills & Disciplines
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary max-w-[60ch]">
              Organized across software engineering, educational content, video
              editing, Lightroom photo editing (as a supporting skill), and
              digital marketing—without invented ratings or unverified claims.
            </p>
          </motion.div>

          <p className="font-mono text-xs text-ink-secondary">
            Editable in{" "}
            <code className="bg-white border border-[#d6ccc0] px-1.5 py-0.5 text-charcoal">
              src/data/skills.ts
            </code>
          </p>
        </div>

        {/* Crisp 3-column editorial matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-[#d6ccc0] mt-12 bg-white">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              className="p-6 sm:p-7 border-r border-b border-[#d6ccc0] flex flex-col justify-between gap-5 hover:bg-offwhite/60 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight text-charcoal">
                    {category.name}
                  </h3>
                  <span className="font-mono text-[10px] text-orange-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {category.items.length > 0 ? (
                  <ul className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[11px] px-2.5 py-1 border border-[#dfd5ca] bg-offwhite text-charcoal"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-grey">
                    Awaiting list
                  </p>
                )}
              </div>

              {category.note && (
                <p className="text-xs leading-relaxed text-ink-secondary pt-3 border-t border-[#ece4da]">
                  {category.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
