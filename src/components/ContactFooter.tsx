"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Youtube } from "lucide-react";
import { contactFormConfig, socialLinks } from "@/data/socialLinks";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  facebook: Youtube,
  tiktok: Youtube,
  email: Youtube,
};

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/15">
          {/* Left Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>06 / Contact</span>
            </div>

            <h2 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.8rem,7vw,5.6rem)]">
              Let&apos;s
              <span className="block text-orange-primary">Connect.</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[48ch]">
              Reach out through any of the verified profiles listed here for
              software development collaborations, ICT education inquiries, or
              video editing projects.
            </p>

            {!contactFormConfig.enabled && (
              <p className="text-xs leading-relaxed text-muted-grey max-w-[52ch] border-l-2 border-white/20 pl-3.5">
                Links-only contact is active so no fake form is displayed. You
                can add Email, Facebook, TikTok, or connect an external form
                provider ({contactFormConfig.providerLabel}) anytime in{" "}
                <code className="font-mono text-white/85">
                  src/data/socialLinks.ts
                </code>
                .
              </p>
            )}
          </motion.div>

          {/* Right Verified Profile Links */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            {socialLinks.map((social, idx) => {
              const Icon = iconMap[social.id];
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="group flex items-center justify-between gap-4 p-5 sm:p-6 border border-white/15 bg-charcoal-soft hover:border-orange-primary hover:bg-orange-primary transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-11 h-11 border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-charcoal group-hover:border-white transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-lg sm:text-xl tracking-tight leading-tight">
                        {social.label}
                      </p>
                      <p className="font-mono text-xs text-muted-grey group-hover:text-white/90 truncate mt-0.5">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 shrink-0 text-white/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted-grey">
          <p>
            © {new Date().getFullYear()} Tharinda Gimhana · B.ICT (Hons.),
            University of Ruhuna
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#software-developer" className="hover:text-white transition-colors">
              Software Developer
            </a>
            <a href="#content-creator-tutor" className="hover:text-white transition-colors">
              Content Creator & Tutor
            </a>
            <a href="#video-editor" className="hover:text-white transition-colors">
              Video Editor
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
