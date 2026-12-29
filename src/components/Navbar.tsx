"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Menu, X, Youtube } from "lucide-react";
import { socialLinks } from "@/data/socialLinks";
import { projects } from "@/data/projects";
import { getVideosByCategory } from "@/data/videos";

const cctCount = getVideosByCategory("content-creator-tutor").length;
const veCount = getVideosByCategory("video-editor").length;

const navItems = [
  { id: "about", label: "About" },
  { id: "software-developer", label: "Software Developer", count: projects.length },
  { id: "content-creator-tutor", label: "Content Creator & Tutor", count: cctCount },
  { id: "video-editor", label: "Video Editor", count: veCount },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  facebook: Youtube,
  tiktok: Youtube,
  email: Youtube,
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md border-b border-white/10 text-white"
            : "bg-transparent border-b border-white/20 text-white"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="font-display font-bold tracking-tight text-base sm:text-lg whitespace-nowrap flex items-baseline gap-0.5 hover:opacity-85 transition-opacity"
          >
            <span>THARINDA</span>
            <span className="text-[10px] font-mono font-normal opacity-80">®</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative text-xs font-medium tracking-wide transition-opacity whitespace-nowrap ${
                    isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.count === "number" && (
                    <span className="ml-1 font-mono text-[10px] opacity-65">
                      ({String(item.count).padStart(2, "0")})
                    </span>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-white"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile`}
                    className="w-8 h-8 flex items-center justify-center border border-white/25 hover:bg-white hover:text-charcoal transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden w-9 h-9 flex items-center justify-center border border-white/30 hover:bg-white hover:text-charcoal transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal text-white flex flex-col justify-between p-6 sm:p-10 xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <span className="font-display font-bold tracking-tight text-lg">
                THARINDA<span className="text-[10px] font-mono ml-0.5 opacity-70">®</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center border border-white/25 hover:bg-orange-primary hover:border-orange-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-white/10 my-auto">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  className="py-4 flex items-baseline justify-between group"
                >
                  <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight group-hover:text-orange-primary transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-muted-grey">
                    {typeof item.count === "number"
                      ? `(${String(item.count).padStart(2, "0")})`
                      : `0${idx + 1}`}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-grey">
                University of Ruhuna · B.ICT (Hons.)
              </span>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="px-3 py-2 border border-white/20 text-xs font-mono flex items-center gap-1.5 hover:bg-orange-primary hover:border-orange-primary transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
