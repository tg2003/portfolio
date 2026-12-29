"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { skillCategories, type SkillCategory } from "@/data/skills";

function SkillCard3D({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  useEffect(() => {
    if (prefersReduced) {
      setEnable3D(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine)");
    setEnable3D(mq.matches);
    const handler = (e: MediaQueryListEvent) => setEnable3D(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.24) }}
      style={{ perspective: "950px" }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="group relative h-full overflow-hidden rounded-sm border border-charcoal-border bg-charcoal-soft p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-300 hover:border-orange-primary shadow-[0_12px_30px_rgba(0,0,0,0.28)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.45)]"
      >
        {/* Subtle cursor-following orange sheen inside card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spotPos.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${spotPos.x}% ${spotPos.y}%, rgba(240, 68, 11, 0.18), transparent 70%)`,
          }}
        />

        {/* Top hairline accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:via-orange-primary/70 transition-colors"
        />

        <div
          className="relative space-y-4"
          style={enable3D ? { transform: "translateZ(20px)" } : undefined}
        >
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-orange-primary transition-colors">
              {category.name}
            </h3>
          </div>

          <ul className="flex flex-wrap gap-1.5">
            {category.items.map((item) => (
              <li
                key={item}
                className="font-mono text-[11px] px-2.5 py-1 border border-charcoal-border bg-charcoal text-white/85 group-hover:border-white/20 transition-colors"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {category.note && (
          <p
            className="relative text-xs leading-relaxed text-muted-grey pt-3 border-t border-charcoal-border"
            style={enable3D ? { transform: "translateZ(12px)" } : undefined}
          >
            {category.note}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-charcoal text-white border-b border-charcoal-border"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-charcoal-border">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-grey">
              <span className="w-6 h-px bg-orange-primary" />
              <span>Capabilities</span>
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.3rem,5vw,4rem)]">
              Skills & Disciplines
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-[60ch]">
              Languages, frameworks, databases, educational content, video
              editing, Lightroom photo editing (as a supporting skill), and
              digital marketing.
            </p>
          </motion.div>
        </div>

        {/* Floating 3D-parallax card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-12">
          {skillCategories.map((category, idx) => (
            <SkillCard3D key={category.id} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
