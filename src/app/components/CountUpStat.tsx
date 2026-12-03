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
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => setDisplayValue(target));
      return () => cancelAnimationFrame(raf);
    }
    if (!inView) {
      return;
    }

    let rafId = 0;
    const durationMs = 1200;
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

  const renderedValue = inView || prefersReducedMotion ? displayValue : 0;

  return (
    <div ref={ref} className="px-0 lg:px-7 first:pl-0 last:pr-0 py-6 lg:py-2 text-left">
      <div className="font-display text-[50px] sm:text-[60px] font-bold leading-none text-white tabular-nums">
        {renderedValue}
        {suffix && <span className="text-[#F2B84B]">{suffix}</span>}
      </div>
      <h3 className="mt-3 font-display text-[17px] font-semibold text-[#F2B84B]">
        {label}
      </h3>
      <p className="mt-1.5 text-[14px] leading-[1.6] text-zinc-400">
        {detail}
      </p>
    </div>
  );
}
