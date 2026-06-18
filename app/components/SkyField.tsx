"use client";

import { useEffect, useRef } from "react";

/**
 * Signature moment: a fixed sky behind the page that travels from cold midnight
 * indigo to a warm rising dawn as you scroll. Stars fade out, a sun-glow rises
 * over the horizon. Coupled to scroll progress; degrades to a calm pre-dawn
 * still under prefers-reduced-motion (and renders a dignified static gradient
 * with no JS at all).
 */
export default function SkyField() {
  const dawn = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const stars = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const field = stars.current;
    if (field && field.childElementCount === 0) {
      for (let i = 0; i < 72; i++) {
        const s = document.createElement("span");
        const sz = (Math.random() * 1.8 + 1).toFixed(2);
        s.style.left = (Math.random() * 100).toFixed(2) + "%";
        s.style.top = (Math.random() * 70).toFixed(2) + "%";
        s.style.width = sz + "px";
        s.style.height = sz + "px";
        if (reduce) {
          s.style.animation = "none";
          s.style.opacity = "0.5";
        } else {
          s.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
          s.style.animationDuration = (2.6 + Math.random() * 3).toFixed(2) + "s";
        }
        field.appendChild(s);
      }
    }

    if (reduce) {
      if (dawn.current) dawn.current.style.opacity = "0.5";
      if (stars.current) stars.current.style.opacity = "0.45";
      if (glow.current) {
        glow.current.style.opacity = "0.5";
        glow.current.style.transform = "translate(-50%, 4%) scale(1)";
      }
      return;
    }

    let ticking = false;
    const draw = () => {
      ticking = false;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      const e = p * p * (3 - 2 * p); // smoothstep
      if (dawn.current) dawn.current.style.opacity = String(e);
      if (stars.current) stars.current.style.opacity = String(Math.max(0, 1 - e * 1.5));
      if (glow.current) {
        glow.current.style.opacity = String(Math.max(0, ((e - 0.12) / 0.88) * 0.95));
        glow.current.style.transform = `translate(-50%, ${(1 - e) * 40}%) scale(${0.68 + e * 0.62})`;
      }
    };
    const onScroll = () => {
      // rAF-batch when available, but fall back to a direct write so the sky
      // still tracks scroll if rAF is throttled.
      if (ticking) return;
      ticking = true;
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(draw);
      else draw();
      // safety: also draw on the next microtask in case rAF never fires
      Promise.resolve().then(() => {
        if (ticking) draw();
      });
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-night" />
      <div className="sky-dawn" ref={dawn} />
      <div className="sky-stars" ref={stars} />
      <div className="sky-glow" ref={glow} />
    </div>
  );
}
