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
        {/* Left: Sticky Editorial Readout + Highlights + 01 ------ 06 Stepper */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 text-left">
          <span className="section-eyebrow italic text-zinc-400 block mb-1">
            Our Achievements
          </span>
          <h2 className="display-xl italic uppercase text-[clamp(2.2rem,4vw,3.4rem)] text-white">
            National <span className="text-[#FACC15]">Track Record</span>
          </h2>

          <div className="mt-8 border-l-2 border-[#FACC15] pl-5 min-h-[250px] transition-all duration-300">
            <span className="section-eyebrow text-[#FACC15] block">
              {current.edition} · {current.competition}
            </span>
            <h3 className="mt-2.5 font-display text-[20px] font-bold text-white inline-flex items-start gap-2">
              <Award
                className="h-5 w-5 text-[#FACC15] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{current.highlight}</span>
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-zinc-300">
              {current.summary}
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
              {current.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-[13px] text-zinc-300"
                >
                  <Check
                    className="h-3.5 w-3.5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 01 ------ 06 Interactive Smooth Scroll Stepper */}
          <div className="mt-8 flex items-center gap-3 font-display text-[17px] font-bold tracking-[0.12em]">
            <span className="text-[#FACC15]">{currentNum}</span>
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
                  className={`h-[3px] transition-all cursor-pointer ${
                    idx <= activeIdx
                      ? "w-5 bg-[#FACC15]"
                      : "w-4 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <span className="text-white">{totalNum}</span>
          </div>

          <div className="mt-9">
            <Link
              href="/legacy-achievements"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FACC15] hover:text-white border-b border-[#FACC15] pb-1 transition-colors"
            >
              View All Achievements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Framed Up-Scrolling Editorial Achievement Showcase */}
        <div className="lg:col-span-7 space-y-10">
          {EDITIONS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={item.edition}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`group relative p-2 bg-zinc-950/90 border transition-all duration-500 ${
                  isActive
                    ? "border-[#FACC15] opacity-100 shadow-[0_20px_60px_rgba(250,204,21,0.08)]"
                    : "border-white/15 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden frame-chamfer">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                  />
                  <div className="absolute top-3 left-3 bg-black/85 border border-white/15 px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#FACC15]">
                    0{idx + 1} · {item.seasonTag}
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-left">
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
