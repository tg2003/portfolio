"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ambient orange cursor-following spotlight (#F0440B).
 * Smoothly trails the pointer and fades out when idle or leaving the viewport.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateEnabled();

    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);
    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let rafId = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let visible = false;

    const setOpacity = (val: number) => {
      el.style.opacity = String(val);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
      setOpacity(1);

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setOpacity(0);
      }, 950);
    };

    const onLeave = () => {
      setOpacity(0);
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(rafId);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[480px] h-[480px] rounded-full opacity-0 transition-opacity duration-700 ease-out will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(240, 68, 11, 0.2) 0%, rgba(240, 68, 11, 0.08) 32%, rgba(240, 68, 11, 0.02) 55%, transparent 72%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
