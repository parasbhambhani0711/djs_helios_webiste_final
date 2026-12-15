"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Award, Check } from "lucide-react";
import { EDITIONS } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AchievementsScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
  });

  // Moves the circular node smoothly from top (0%) to bottom (100%) of the vertical spine
  const dotTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const lineScaleY = smoothProgress;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      EDITIONS.length - 1,
      Math.max(0, Math.floor(latest * EDITIONS.length))
    );
    if (nextIdx !== activeIdx) {
      setActiveIdx(nextIdx);
    }
  });

  const jumpToEdition = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.offsetTop;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const targetProgress = (index + 0.15) / EDITIONS.length;
    window.scrollTo({
      top: sectionTop + scrollableDistance * targetProgress,
      behavior: "smooth",
    });
  };

  const current = EDITIONS[activeIdx] ?? EDITIONS[0];
  const currentNum = String(activeIdx + 1).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="achievements"
      style={{ height: `${EDITIONS.length * 75}vh` }}
      className="relative w-full border-b border-white/15"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-center overflow-hidden py-6 lg:py-10">
        <div className="max-w-[1160px] w-full mx-auto px-5 sm:px-7">
          {/* Top Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 lg:mb-10">
            <div className="text-left">
              <span className="section-eyebrow text-[#F2B84B] block mb-1">
                Our Achievements
              </span>
              <h2 className="display-xl uppercase text-[clamp(1.75rem,3.4vw,2.75rem)] text-white leading-[0.98]">
                National <span className="text-[#F2B84B]">Track Record</span>
              </h2>
            </div>

            <Link
              href="/legacy-achievements"
              className="group inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300 self-start sm:self-end"
            >
              View All Achievements
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 3-Part Stage: Photo (Left) | Scrolling Timeline Node (Center) | Content (Right) */}
          <div className="grid grid-cols-[36px_1fr] md:grid-cols-[1fr_72px_1fr] gap-4 sm:gap-6 lg:gap-8 items-center">
            {/* CENTER-ON-MOBILE / CENTER-COLUMN VERTICAL SPINE + TRAVELING CIRCULAR DOT */}
            <div className="relative h-[360px] sm:h-[420px] md:h-[430px] flex justify-center order-1 md:order-2">
              {/* Background Track Line */}
              <div
                aria-hidden="true"
                className="absolute top-5 bottom-5 w-[2px] bg-white/15 rounded-full"
              />

              {/* Scroll-Filled Solar Amber Progress Line */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute top-5 bottom-5 w-[2px] origin-top bg-gradient-to-b from-[#F2B84B] via-[#F2B84B] to-[#145A46] rounded-full shadow-[0_0_12px_rgba(242,184,75,0.5)]"
              />

              {/* Milestone Tick Dots Along Spine */}
              <div className="absolute top-5 bottom-5 inset-x-0 flex flex-col justify-between items-center pointer-events-auto">
                {EDITIONS.map((item, idx) => {
                  const passed = idx <= activeIdx;
                  return (
                    <button
                      key={item.edition}
                      type="button"
                      onClick={() => jumpToEdition(idx)}
                      aria-label={`Jump to ${item.edition}`}
                      title={`${String(idx + 1).padStart(2, "0")} · ${item.edition}`}
                      className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                        passed
                          ? "bg-[#F2B84B] border-[#F2B84B] scale-110"
                          : "bg-black border-white/35 hover:border-[#F2B84B]"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Traveling Circular Node (01 -> 07) */}
              <div className="absolute top-5 bottom-5 inset-x-0 pointer-events-none">
                <motion.div
                  style={{ top: dotTop }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black border-2 border-[#F2B84B] ring-4 ring-black flex items-center justify-center text-[#F2B84B] font-display font-extrabold text-[13px] md:text-[15px] shadow-[0_0_24px_rgba(242,184,75,0.45)]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={currentNum}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: EASE }}
                      >
                        {currentNum}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* MOBILE STACKED / DESKTOP LEFT & RIGHT CONTENT */}
            <div className="contents">
              {/* LEFT: Properly Fitted 4:3 Edition Photo */}
              <div className="order-2 md:order-1 w-full">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.edition}
                    initial={{ opacity: 0, y: 18, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.985 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="relative w-full aspect-[4/3] max-h-[230px] sm:max-h-[300px] md:max-h-[380px] rounded-2xl overflow-hidden border border-white/20 bg-zinc-950 shadow-[0_22px_55px_rgba(0,0,0,0.85)]"
                  >
                    <Image
                      src={current.photo}
                      alt={current.photoAlt}
                      fill
                      priority={activeIdx === 0}
                      sizes="(max-width: 768px) 85vw, 45vw"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"
                    />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-black/85 border border-[#F2B84B]/40 text-[#F2B84B] font-display text-[11px] font-bold uppercase tracking-[0.12em] backdrop-blur-md">
                        {currentNum} · {current.seasonTag}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-300 bg-black/75 px-2.5 py-1 rounded-full backdrop-blur-md">
                        {current.edition}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile-only Compact Details Below Photo */}
                <div className="mt-4 md:hidden text-left">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${current.edition}-mobile`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="p-4 rounded-xl bg-zinc-950/90 border border-white/15"
                    >
                      <h3 className="font-display text-[17px] font-bold text-white leading-snug">
                        {current.competition}
                      </h3>
                      <p className="mt-1.5 inline-flex items-start gap-1.5 text-[12.5px] font-semibold text-[#F2B84B]">
                        <Award
                          className="h-3.5 w-3.5 text-[#F2B84B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{current.highlight}</span>
                      </p>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-300 line-clamp-2">
                        {current.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* RIGHT (DESKTOP): Full Achievement Details Card */}
              <div className="hidden md:block order-3 w-full text-left">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={`${current.edition}-desktop`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="p-6 lg:p-7 rounded-2xl bg-zinc-950/90 border border-white/15 shadow-[0_22px_55px_rgba(0,0,0,0.8)] backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#F2B84B]/15 border border-[#F2B84B]/40 text-[#F2B84B] text-[11px] font-display font-bold uppercase tracking-[0.12em]">
                        {current.edition}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                        Milestone {currentNum} of{" "}
                        {String(EDITIONS.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="font-display text-[22px] lg:text-[25px] font-bold text-white leading-snug">
                      {current.competition}
                    </h3>

                    <div className="mt-2.5 inline-flex items-start gap-2 text-[13.5px] font-semibold text-[#F2B84B]">
                      <Award
                        className="h-4 w-4 text-[#F2B84B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{current.highlight}</span>
                    </div>

                    <p className="mt-3 text-[14px] leading-[1.65] text-zinc-300">
                      {current.summary}
                    </p>

                    <ul className="mt-4 pt-3.5 border-t border-white/10 space-y-2">
                      {current.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13px] leading-snug text-zinc-200"
                        >
                          <Check
                            className="h-3.5 w-3.5 text-[#F2B84B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}