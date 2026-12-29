"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";

const TITLES = [
  "Full Stack Developer",
  "Creative Technologist",
  "ICT Educator",
];

function TypingTitle() {
  const prefersReduced = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(TITLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(TITLES[0]);
      return;
    }

    const current = TITLES[titleIndex];
    const typeSpeed = isDeleting ? 40 : 75;
    const pauseMs = 1800;

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? current.slice(0, displayText.length - 1)
            : current.slice(0, displayText.length + 1)
        );
      }, typeSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, prefersReduced, titleIndex]);

  return (
    <span className="inline-flex items-center font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-white">
      <span>{displayText}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block w-[7px] h-[14px] bg-white animate-pulse"
        />
      )}
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Restrained layered depth shifts
  const bgTypeX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const bgTypeY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-2.2, 2.2]);
  const cardX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const cardY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    if (prefersReduced) {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine)");
    setEnableParallax(mq.matches);
    const handler = (e: MediaQueryListEvent) => setEnableParallax(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableParallax || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full overflow-hidden bg-orange-primary text-white flex flex-col justify-between pt-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 52% 38%, #f5541d 0%, #f0440b 52%, #d33503 100%)",
        perspective: "1200px",
      }}
    >
      {/* Editorial Grid Overlay with Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <div className="absolute inset-y-0 left-5 sm:left-8 lg:left-12 w-px bg-white/15" />
        <div className="absolute inset-y-0 left-1/3 w-px bg-white/10 hidden md:block" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-white/10 hidden md:block" />
        <div className="absolute inset-y-0 right-5 sm:right-8 lg:right-12 w-px bg-white/15" />
        <div className="absolute inset-x-0 top-[44%] h-px bg-white/12" />
        <div className="absolute inset-x-0 bottom-[18%] h-px bg-white/12 hidden sm:block" />

        {/* Crosshair ticks */}
        <span className="grid-cross text-white absolute top-[44%] left-5 sm:left-8 lg:left-12 -translate-x-1/2 -translate-y-1/2 w-3 h-3" />
        <span className="grid-cross text-white absolute top-[44%] left-1/3 -translate-x-1/2 -translate-y-1/2 w-3 h-3 hidden md:block" />
        <span className="grid-cross text-white absolute top-[44%] left-2/3 -translate-x-1/2 -translate-y-1/2 w-3 h-3 hidden md:block" />
        <span className="grid-cross text-white absolute top-[44%] right-5 sm:right-8 lg:right-12 translate-x-1/2 -translate-y-1/2 w-3 h-3" />
      </div>

      {/* Layer 1: Oversized Background Typography */}
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { x: bgTypeX, y: bgTypeY } : undefined}
        className="pointer-events-none select-none absolute inset-x-0 top-[14%] sm:top-[12%] lg:top-[11%] flex flex-col items-center justify-center z-0 px-3"
      >
        <span className="font-display font-black uppercase tracking-[-0.045em] leading-[0.82] text-white/[0.17] text-[clamp(4.4rem,18vw,17rem)] whitespace-nowrap">
          THARINDA
        </span>
        <span className="font-display font-black uppercase tracking-[-0.045em] leading-[0.82] text-white/[0.11] text-[clamp(3.8rem,15.5vw,14.5rem)] whitespace-nowrap mt-1 sm:-mt-2">
          GIMHANA
        </span>
      </motion.div>

      {/* Layer 2: Foreground Real Portrait Cutout */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end">
        <motion.div
          style={
            enableParallax
              ? {
                  x: portraitX,
                  y: portraitY,
                  rotateY: portraitRotateY,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-end justify-center w-full max-w-[390px] sm:max-w-[500px] lg:max-w-[580px] xl:max-w-[630px]"
        >
          <div className="relative flex items-end justify-center">
            {/* Warm ambient orange bounce glow behind portrait shoulders/head */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 bottom-8 top-6 rounded-full opacity-75 blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 42%, rgba(255, 166, 102, 0.34) 0%, rgba(240, 68, 11, 0.24) 48%, transparent 74%)",
              }}
            />

            <img
              src="/images/tharinda-portrait.png"
              alt="Tharinda Gimhana — Full Stack Developer, ICT Educator, and Video Editor"
              className="relative z-10 w-auto max-h-[68svh] sm:max-h-[76svh] lg:max-h-[88svh] object-contain object-bottom select-none"
              style={{
                filter:
                  "contrast(1.06) saturate(1.06) brightness(0.95) sepia(0.08) drop-shadow(0 0 18px rgba(255, 118, 48, 0.28)) drop-shadow(0 28px 52px rgba(23, 17, 15, 0.42))",
              }}
            />

            {/* Warm orange rim/wrap lighting masked precisely to portrait silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 mix-blend-soft-light opacity-75"
              style={{
                WebkitMaskImage: "url(/images/tharinda-portrait.png)",
                maskImage: "url(/images/tharinda-portrait.png)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center bottom",
                maskPosition: "center bottom",
                background:
                  "radial-gradient(ellipse at 12% 38%, rgba(255, 132, 56, 0.85) 0%, transparent 45%), radial-gradient(ellipse at 88% 36%, rgba(255, 118, 42, 0.85) 0%, transparent 45%), linear-gradient(180deg, rgba(255, 160, 100, 0.22) 0%, transparent 35%, rgba(23, 17, 15, 0.35) 100%)",
              }}
            />

            {/* Subtle warm edge rim overlay for cohesive fiery stage integration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 mix-blend-color opacity-20"
              style={{
                WebkitMaskImage: "url(/images/tharinda-portrait.png)",
                maskImage: "url(/images/tharinda-portrait.png)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center bottom",
                maskPosition: "center bottom",
                background:
                  "linear-gradient(125deg, #f0440b 0%, transparent 38%, transparent 62%, #f0440b 100%)",
              }}
            />

            {/* Portrait wrapper ends cleanly without partial bottom gradient */}
          </div>
        </motion.div>
      </div>

      {/* Full-width bottom gradient fading the hero stage seamlessly into #17110f */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 sm:h-32 bg-gradient-to-t from-[#17110f] via-[#17110f]/40 to-transparent"
      />

      {/* Layer 3: Editorial Content Overlay */}
      <div className="relative z-30 mx-auto max-w-[1440px] w-full flex-1 flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
        {/* Top Row: Intro Statement + Right Editorial Card */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mt-4 lg:mt-16">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="max-w-[290px] sm:max-w-[340px] space-y-3"
          >
            <div className="inline-flex items-center gap-2 bg-charcoal/85 backdrop-blur-sm px-3 py-1.5 border border-white/15">
              <TypingTitle />
            </div>
            <p className="font-mono text-[11px] sm:text-xs leading-relaxed uppercase tracking-[0.06em] text-white/95 drop-shadow-[0_1px_6px_rgba(23,17,15,0.25)]">
              B.ICT (Hons.) Undergraduate at the University of Ruhuna — crafting
              software, teaching A/L ICT through MotivIT, and editing creative
              visual stories.
            </p>
          </motion.div>

          {/* Reference-inspired sharp floating preview card (adapted to MotivIT) */}
          <motion.a
            href="#content-creator-tutor"
            style={enableParallax ? { x: cardX, y: cardY } : undefined}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="hidden lg:flex flex-col w-[196px] bg-white text-charcoal p-2.5 shadow-[0_18px_40px_rgba(23,17,15,0.22)] hover:-translate-y-1 transition-transform group"
          >
            <div className="aspect-[4/3] w-full bg-charcoal relative flex flex-col justify-between p-3 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-muted-grey">
                  Channel
                </span>
                <span className="w-6 h-6 bg-orange-primary text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                </span>
              </div>
              <div className="my-auto py-2">
                <img
                  src="/images/motivit-logo-white.png"
                  alt="MotivIT logo"
                  className="w-full h-auto max-h-9 object-contain object-left"
                />
                <p className="font-mono text-[10px] text-white/65 mt-1.5">
                  @motivittg
                </p>
              </div>
            </div>
            <div className="pt-2.5 pb-0.5 px-0.5 flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-semibold tracking-wide text-charcoal">
                ICT & CONTENT
              </span>
              <span className="text-ink-secondary">/YouTube</span>
            </div>
          </motion.a>
        </div>

        {/* Bottom Row: Bold Name Lockup + CTA / Let's Talk Badge */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-48 sm:pt-36 lg:pt-0">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-2"
          >
            <p className="font-mono text-xs tracking-[0.12em] text-white/90">
              ©2026
            </p>
            <h1 className="font-display font-black uppercase text-white tracking-[-0.04em] leading-[0.88] text-[clamp(2.55rem,7vw,5.4rem)] drop-shadow-[0_2px_18px_rgba(23,17,15,0.2)]">
              THARINDA
              <span className="block sm:inline sm:ml-3">GIMHANA</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#software-developer"
                className="inline-flex items-center gap-2 bg-white text-charcoal px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-medium hover:bg-charcoal hover:text-white transition-colors"
              >
                <span>Explore Work</span>
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#content-creator-tutor"
                className="inline-flex items-center gap-2 border border-white/60 bg-charcoal/25 backdrop-blur-xs text-white px-4 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-white hover:text-charcoal transition-colors"
              >
                <span>MotivIT Videos</span>
              </a>
            </div>
          </motion.div>

          {/* Bottom-right Charcoal Contact Card */}
          <motion.a
            href="#contact"
            style={enableParallax ? { x: cardX, y: cardY } : undefined}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="self-start sm:self-end flex items-center gap-3.5 bg-charcoal text-white p-2.5 pr-3 border border-white/15 shadow-[0_18px_40px_rgba(23,17,15,0.3)] hover:bg-charcoal-soft transition-colors group"
          >
            <div className="w-12 h-12 bg-orange-primary overflow-hidden shrink-0 border border-white/10">
              <img
                src="/images/tharinda-portrait.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_12%] scale-110"
              />
            </div>
            <div className="pr-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-grey">
                Let&apos;s Talk
              </p>
              <p className="font-display font-bold text-sm leading-tight mt-0.5">
                Tharinda Gimhana
              </p>
              <p className="text-[11px] text-white/65 leading-tight">
                Full Stack Developer
              </p>
            </div>
            <span className="w-8 h-8 bg-white text-charcoal flex items-center justify-center shrink-0 group-hover:bg-orange-primary group-hover:text-white transition-colors">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
