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
import { ArrowRight, Trophy } from "lucide-react";
import { EDITIONS } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

const CARD_CHAMFER =
  "polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)";

const CURSOR_CHAMFER =
  "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)";

export default function AchievementsScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 32,
    mass: 0.4,
  });

  // Moves the chamfered index box smoothly along the vertical spine
  const cursorTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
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
  const totalNum = String(EDITIONS.length).padStart(2, "0");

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
          {/* Unified Architectural Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 lg:mb-10">
            <div className="text-left">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
                <span className="section-eyebrow text-[#F2B84B]">
                  Our Achievements
                </span>
              </div>
              <h2 className="display-xl uppercase text-[clamp(1.75rem,3.4vw,2.75rem)] text-white leading-[1.02]">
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

          {/* 3-Part Stage: Chamfered Photo (Left) | Vertical Spine + Index Box (Center) | Race Record Card (Right) */}
          <div className="grid grid-cols-[44px_1fr] md:grid-cols-[1fr_76px_1fr] gap-4 sm:gap-6 lg:gap-7 items-center">
            {/* VERTICAL SPINE + CHAMFERED SLIDING INDEX BOX */}
            <div className="relative h-[360px] sm:h-[420px] md:h-[430px] flex justify-center order-1 md:order-2 select-none">
              {/* Hairline Steel Track */}
              <div
                aria-hidden="true"
                className="absolute top-4 bottom-4 w-[1px] bg-white/20"
              />

              {/* Scroll-Filled Gold Progress Bar */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute top-4 bottom-4 w-[2px] origin-top bg-[#F2B84B]"
              />

              {/* Subtle Milestone Notches Along Spine */}
              <div className="absolute top-4 bottom-4 inset-x-0 flex flex-col justify-between items-center pointer-events-auto">
                {EDITIONS.map((item, idx) => {
                  const passed = idx <= activeIdx;
                  return (
                    <button
                      key={item.edition}
                      type="button"
                      onClick={() => jumpToEdition(idx)}
                      aria-label={`Jump to ${item.edition}`}
                      title={`${String(idx + 1).padStart(2, "0")} · ${item.edition}`}
                      className="group py-1.5 px-2 flex items-center justify-center cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 w-1.5 transition-colors duration-200 ${
                          passed
                            ? "bg-[#F2B84B]"
                            : "bg-zinc-700 group-hover:bg-[#F2B84B]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Sliding Chamfered Index Box Only (01 -> 07) */}
              <div className="absolute top-4 bottom-4 inset-x-0 pointer-events-none">
                <motion.div
                  style={{ top: cursorTop }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <div
                    style={{ clipPath: CURSOR_CHAMFER }}
                    className="p-[1px] bg-[#F2B84B] shadow-[0_10px_24px_rgba(0,0,0,0.95)]"
                  >
                    <div
                      style={{ clipPath: CURSOR_CHAMFER }}
                      className="w-10 h-8 md:w-11 md:h-9 bg-zinc-950 flex items-center justify-center text-[#F2B84B] font-display font-extrabold text-[13px] md:text-[14px] tracking-[0.08em]"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={currentNum}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16, ease: EASE }}
                        >
                          {currentNum}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* LEFT & RIGHT CONTENT */}
            <div className="contents">
              {/* LEFT: Chamfered 4:3 Edition Plate */}
              <div className="order-2 md:order-1 w-full">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.edition}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{ clipPath: CARD_CHAMFER }}
                    className="p-[1px] bg-gradient-to-br from-white/30 via-white/12 to-[#F2B84B]/45 shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
                  >
                    <div
                      style={{ clipPath: CARD_CHAMFER }}
                      className="relative w-full aspect-[4/3] max-h-[230px] sm:max-h-[300px] md:max-h-[385px] overflow-hidden bg-zinc-950"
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
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35"
                      />

                      {/* Top-Left Crisp Telemetry Tag */}
                      <div className="absolute top-3.5 left-4 flex items-center gap-2 bg-black/85 border border-white/20 px-3 py-1">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 bg-[#F2B84B]"
                        />
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-100">
                          {current.seasonTag}
                        </span>
                      </div>

                      {/* Bottom-Left Chamfered Gold Edition Plate */}
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="btn-chamfer-sm inline-flex items-center gap-1.5 bg-[#F2B84B] px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-black">
                          {current.edition}
                        </span>
                        <span className="bg-black/85 border border-white/15 px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.14em] text-zinc-300">
                          {currentNum} / {totalNum}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile-only Compact Details Below Photo */}
                <div className="mt-3.5 md:hidden text-left">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${current.edition}-mobile`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="p-4 bg-zinc-950 border border-white/15 border-l-2 border-l-[#F2B84B]"
                    >
                      <h3 className="font-display text-[16px] font-bold text-white leading-snug">
                        {current.competition}
                      </h3>
                      <p className="mt-1.5 inline-flex items-start gap-1.5 text-[12px] font-semibold text-[#F2B84B]">
                        <Trophy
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

              {/* RIGHT (DESKTOP): Chamfered Race-Record Specification Sheet */}
              <div className="hidden md:block order-3 w-full text-left">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={`${current.edition}-desktop`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{ clipPath: CARD_CHAMFER }}
                    className="p-[1px] bg-gradient-to-br from-[#F2B84B]/50 via-white/15 to-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                  >
                    <div
                      style={{ clipPath: CARD_CHAMFER }}
                      className="bg-zinc-950 p-6 lg:p-7"
                    >
                      {/* Top Telemetry Header */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2B84B]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-[#F2B84B]"
                          />
                          {current.edition}
                        </span>
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                          Record {currentNum} — {totalNum}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-[21px] lg:text-[24px] font-bold text-white leading-snug">
                        {current.competition}
                      </h3>

                      {/* Highlight Callout Strip */}
                      <div className="mt-3 border-l-2 border-[#F2B84B] bg-[#F2B84B]/[0.06] px-3.5 py-2 flex items-start gap-2.5">
                        <Trophy
                          className="h-4 w-4 text-[#F2B84B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-[13px] font-semibold leading-snug text-[#F2B84B]">
                          {current.highlight}
                        </span>
                      </div>

                      <p className="mt-3.5 text-[13.5px] lg:text-[14px] leading-[1.65] text-zinc-300">
                        {current.summary}
                      </p>

                      {/* Numbered Race-Log Highlights */}
                      <ul className="mt-4 pt-3.5 border-t border-white/10 space-y-2">
                        {current.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[12.5px] lg:text-[13px] leading-snug text-zinc-200"
                          >
                            <span className="font-display text-[11px] font-extrabold text-[#F2B84B] mt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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