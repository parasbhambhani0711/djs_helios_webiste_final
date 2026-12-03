"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CountUpStatProps {
  target: number;
  suffix?: string;
  label: string;
  detail: string;
}

export default function CountUpStat({
  target,
  suffix = "",
  label,
  detail,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let rafId = 0;
    const durationMs = 1350;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReducedMotion]);

  const renderedValue = prefersReducedMotion ? target : displayValue;

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-[#0C121E] border border-white/10 p-6 sm:p-7 text-left hover:border-[#F59E0B]/40 transition-colors"
    >
      <div className="font-display text-[44px] sm:text-[52px] font-bold leading-none text-[#FBBF24] tabular-nums">
        {renderedValue}
        <span className="text-[#34D399]">{suffix}</span>
      </div>
      <h3 className="mt-3 font-display text-[17px] font-bold text-white">
        {label}
      </h3>
      <p className="mt-1.5 text-[13px] leading-[1.6] text-slate-300">
        {detail}
      </p>
    </div>
  );
}
