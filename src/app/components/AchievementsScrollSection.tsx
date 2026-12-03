"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check } from "lucide-react";
import { EDITIONS } from "@/data/helios";

export default function AchievementsScrollSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const targetLine = window.innerHeight * 0.46;
      let closestIdx = 0;
      let minDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetLine);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIdx(closestIdx);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = EDITIONS[activeIdx] ?? EDITIONS[0];
  const currentNum = `0${activeIdx + 1}`;
  const totalNum = `0${EDITIONS.length}`;

  return (
    <section
      id="achievements"
      className="w-full py-24 lg:py-32 border-b border-white/15"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Compact Sticky Readout + 01 ------ 06 Stepper (fits comfortably inside viewport) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 text-left">
          <span className="section-eyebrow text-zinc-400 block mb-1">
            Our Achievements
          </span>
          <h2 className="display-xl italic uppercase text-[clamp(2rem,3.6vw,3rem)] text-white leading-[0.98]">
            National <span className="text-[#F2B84B]">Track Record</span>
          </h2>

          <div className="mt-5 border-l-2 border-[#F2B84B] pl-4 min-h-[168px] transition-all duration-300">
            <span className="section-eyebrow text-[#F2B84B] block">
              {current.edition} · {current.seasonTag}
            </span>
            <h3 className="mt-2 font-display text-[18px] font-bold text-white inline-flex items-start gap-2">
              <Award
                className="h-4 w-4 text-[#F2B84B] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>{current.highlight}</span>
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-zinc-300 line-clamp-3">
              {current.summary}
            </p>
            <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center gap-2 text-[12px] text-zinc-300">
              <Check
                className="h-3.5 w-3.5 text-[#F2B84B] shrink-0"
                aria-hidden="true"
              />
              <span className="line-clamp-1">{current.highlights[0]}</span>
            </div>
          </div>

          {/* 01 ------ 06 Stepper */}
          <div className="mt-5 flex items-center gap-3 font-display text-[16px] font-bold tracking-[0.12em]">
            <span className="text-[#F2B84B]">{currentNum}</span>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              {EDITIONS.map((item, idx) => (
                <button
                  key={item.edition}
                  type="button"
                  aria-label={`Scroll to ${item.edition}`}
                  onClick={() =>
                    cardRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    })
                  }
                  className={`h-[2px] transition-all cursor-pointer ${
                    idx <= activeIdx
                      ? "w-6 bg-[#F2B84B]"
                      : "w-4 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <span className="text-white">{totalNum}</span>
          </div>

          <div className="mt-7">
            <Link
              href="/legacy-achievements"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
            >
              View All Achievements
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Polished Designer Scroll Showcase Frames */}
        <div className="lg:col-span-7 space-y-10">
          {EDITIONS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={item.edition}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`group relative p-2 sm:p-2.5 bg-zinc-950/90 border transition-all duration-500 ease-out ${
                  isActive
                    ? "border-[#F2B84B] shadow-[0_24px_60px_rgba(242,184,75,0.12)] opacity-100 scale-[1.01]"
                    : "border-white/15 opacity-75 hover:opacity-100 hover:border-white/35"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="btn-chamfer-sm bg-black/90 border border-[#F2B84B]/40 px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#F2B84B]">
                      0{idx + 1} · {item.seasonTag}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[#F2B84B]" : "bg-white/25"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-left">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B] block mb-0.5">
                      {item.competition}
                    </span>
                    <h3 className="font-display italic text-[24px] sm:text-[28px] font-bold text-white leading-tight">
                      {item.edition}
                    </h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
