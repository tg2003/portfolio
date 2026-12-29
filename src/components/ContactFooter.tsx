"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { contactFormConfig, socialLinks } from "@/data/socialLinks";

const iconMap = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
};

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="bg-charcoal-deep text-white border-t border-charcoal-border"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-charcoal-border">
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
              <span>Contact</span>
            </div>

            <h2 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.8rem,7vw,5.6rem)]">
              Let&apos;s
              <span className="block text-orange-primary">Connect.</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[48ch]">
              Reach out directly via email or any verified profile for software
              development collaborations, ICT education inquiries, or video
              editing projects.
            </p>

            {!contactFormConfig.enabled && (
              <p className="text-xs leading-relaxed text-muted-grey max-w-[52ch] border-l-2 border-orange-primary/60 pl-3.5">
                Direct contact links active — optionally connect{" "}
                {contactFormConfig.providerLabel} anytime in{" "}
                <code className="font-mono text-white/85">
                  src/data/socialLinks.ts
                </code>
                .
              </p>
            )}
          </motion.div>

          {/* Right Verified Profile Links */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 content-center">
            {socialLinks.map((social, idx) => {
              const Icon = iconMap[social.id];
              const isEmail = social.id === "email";
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group flex flex-col justify-between gap-5 p-5 border border-charcoal-border bg-charcoal-soft hover:border-orange-primary hover:bg-orange-primary transition-colors min-w-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-charcoal group-hover:border-white transition-colors">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-lg tracking-tight leading-tight">
                      {social.label}
                    </p>
                    <p className="font-mono text-[11px] text-muted-grey group-hover:text-white/90 truncate mt-1">
                      {social.handle}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted-grey">
          <p>© {new Date().getFullYear()} Tharinda Gimhana</p>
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
