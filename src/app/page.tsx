"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Target,
  Trophy,
  X,
} from "lucide-react";
import Hero from "./components/Hero";
import CountUpStat from "./components/CountUpStat";
import ScrollSectionNav from "./components/ScrollSectionNav";
import AchievementsScrollSection from "./components/AchievementsScrollSection";
import {
  COUNT_UP_STATS,
  CURRENT_SQUAD,
  DIVISIONS,
  EDITIONS,
  PARTNERS,
  PRESS_CLIPPINGS,
  SITE_META,
  VISION_2027,
} from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

const CARD_CHAMFER =
  "polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)";

const TILE_CHAMFER =
  "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)";

const SCROLL_SECTIONS = [
  { id: "about-us", label: "About Us" },
  { id: "our-cars", label: "Our Cars" },
  { id: "vision", label: "Vision" },
  { id: "metrics", label: "Metrics" },
  { id: "achievements", label: "Achievements" },
  { id: "departments", label: "Departments" },
  { id: "team", label: "Team" },
  { id: "sponsors", label: "Sponsors" },
  { id: "media", label: "News" },
];

const SEASON_TARGETS = [
  {
    status: "Active",
    title: "High-Efficiency Solar Canopy & MPPT",
    detail:
      "Maximize real-time photovoltaic energy harvest for sustained endurance runs.",
  },
  {
    status: "In Build",
    title: "Custom Battery Thermal Cooling",
    detail:
      "Maintain stable pack temperatures under peak track discharge loads.",
  },
  {
    status: "Design",
    title: "Lightweight Spaceframe & Low-Drag Aero",
    detail:
      "Reduce chassis mass and aerodynamic resistance across highway speeds.",
  },
  {
    status: "Race Goal",
    title: "National Podium Finish · SEVC Early 2027",
    detail:
      "First-attempt scrutineering clearance and top-tier endurance classification.",
  },
];

function getRankBadge(highlight?: string): string | null {
  if (!highlight) return null;

  const airMatch = highlight.match(/(?:All India Rank|AIR)\s*[-#]?\s*(\d+)/i);
  if (airMatch) return `AIR ${airMatch[1]}`;

  if (/Overall\s+Champion|National\s+Champion/i.test(highlight)) {
    return "1ST · CHAMPIONS";
  }

  const overallMatch = highlight.match(
    /\b(1st|2nd|3rd|\d+th)\s*(?:Overall|Place|Rank|Position)/i
  );
  if (overallMatch) {
    const pos = overallMatch[1].toUpperCase();
    return pos === "1ST" ? "1ST OVERALL" : `${pos} OVERALL`;
  }

  const ordinalMatch = highlight.match(/\b(1st|2nd|3rd|\d+th)\b/i);
  if (ordinalMatch) return `${ordinalMatch[1].toUpperCase()} PLACE`;

  return highlight.split("·")[0].trim();
}

export default function Home() {
  const editionsTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeClip, setActiveClip] = useState<
    (typeof PRESS_CLIPPINGS)[number] | null
  >(null);
  const [clipZoomed, setClipZoomed] = useState(false);

  useEffect(() => {
    if (!activeClip) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveClip(null);
        setClipZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeClip]);

  const scrollEditions = (direction: "left" | "right") => {
    const el = editionsTrackRef.current;
    if (!el) return;
    const step = Math.max(345, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full flex flex-col text-white">
      <ScrollSectionNav sections={SCROLL_SECTIONS} />

      {/* 1. ASYMMETRIC SOLAR VIDEO HERO */}
      <Hero />

      {/* 2. ABOUT US — BOLD EDITORIAL HEADER + OVERLAPPING ARCHIVE PLATES */}
      <section
        id="about-us"
        className="relative w-full py-24 lg:py-32 border-b border-white/15 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(242,184,75,0.09),transparent_58%)]"
        />

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5 text-left"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F2B84B]/10 border border-[#F2B84B]/40 mb-4">
              <span className="h-2 w-2 rounded-full bg-[#F2B84B]" />
              <span className="font-display text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.18em] text-[#F2B84B]">
                About Us
              </span>
            </div>

            <h2 className="display-xl uppercase text-[clamp(2.25rem,4.2vw,3.45rem)] text-white leading-[1.03]">
              Mumbai&apos;s <span className="text-[#F2B84B]">Solar Racing</span>{" "}
              Pioneers.
            </h2>

            <div className="mt-6 space-y-4 border-l-2 border-[#F2B84B]/55 pl-4 sm:pl-5">
              <p className="text-[15.5px] sm:text-[16px] leading-[1.75] text-zinc-200">
                Founded in {SITE_META.founded} at {SITE_META.college}, DJS Helios
                became the first student committee in {SITE_META.city} to design,
                manufacture, and race a solar-powered electric vehicle from a
                clean sheet.
              </p>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.75] text-zinc-300">
                From sweeping overall national titles in 2018 to podium finishes
                in Coimbatore and SEVC 2026, every weld, circuit, and solar string
                is built inside our workshop by undergraduates.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3.5 pt-5 border-t border-white/10">
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B84B] block">
                  Est. {SITE_META.founded} · {SITE_META.city}
                </span>
                <span className="mt-0.5 text-[13px] font-medium text-zinc-300 block">
                  First Collegiate Solar Team
                </span>
              </div>
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B84B] block">
                  100% In-House Build
                </span>
                <span className="mt-0.5 text-[13px] font-medium text-zinc-300 block">
                  Clean-Sheet Undergraduate R&amp;D
                </span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="btn-chamfer group inline-flex items-center gap-2.5 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-7 py-3 text-[12px] font-bold uppercase tracking-[0.13em] text-black transition-all duration-200"
              >
                View Full Story
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 lg:pl-6 pt-2 pb-4">
            <div className="flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                className="group relative w-[92%] sm:w-[85%] ml-auto aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.85)] -rotate-1 transition-all duration-500 hover:rotate-0 hover:border-[#F2B84B]/60"
              >
                <Image
                  src="/archive/team-2025-26.jpg"
                  alt="DJS Helios 2025–26 competition squad behind Vehicle #11"
                  fill
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  className="object-cover object-[50%_38%] transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 to-transparent"
                />
                <span className="absolute top-3.5 right-3.5 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-zinc-200">
                  2025–26 Squad · Vehicle #11
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
                className="group relative w-[86%] sm:w-[79%] mr-auto -mt-10 sm:-mt-16 aspect-[16/10] overflow-hidden bg-zinc-950 border-2 border-[#F2B84B]/80 shadow-[0_28px_70px_rgba(0,0,0,0.95)] rotate-1 z-10 transition-all duration-500 hover:rotate-0 hover:border-[#F2B84B]"
              >
                <Image
                  src="/archive/champions-2018-trophies.jpg"
                  alt="DJS Helios championship squad holding national trophies beside solar car"
                  fill
                  sizes="(max-width: 1024px) 86vw, 44vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent"
                />
                <span className="btn-chamfer-sm absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 bg-[#F2B84B] px-3 py-1 font-display text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-black shadow-lg">
                  <Trophy className="h-3 w-3 stroke-[2.4]" aria-hidden="true" />
                  2018 Overall National Champions
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR FLEET — CHAMFERED MOTORSPORT FLASHCARDS WITH RANK BADGES */}
      <section
        id="our-cars"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Our Fleet
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Solar <span className="text-[#F2B84B]">Editions</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5 self-start sm:self-end shrink-0">
              <Link
                href="/cars"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
              >
                Complete Edition Specs
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollEditions("left")}
                  aria-label="Scroll solar editions left"
                  className="btn-chamfer-sm inline-flex h-10 w-10 items-center justify-center bg-black hover:bg-[#F2B84B] active:scale-95 text-white hover:text-black transition-all duration-200 cursor-pointer"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.25)" }}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollEditions("right")}
                  aria-label="Scroll solar editions right"
                  className="btn-chamfer-sm inline-flex h-10 w-10 items-center justify-center bg-[#F2B84B] hover:bg-[#DFA232] active:scale-95 text-black transition-all duration-200 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          <div
            ref={editionsTrackRef}
            className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {EDITIONS.map((car, idx) => {
              const rankBadge = getRankBadge(car.highlight);
              return (
                <motion.div
                  key={car.edition}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EASE,
                  }}
                  className="w-[300px] sm:w-[345px] shrink-0 snap-start flex"
                >
                  <Link
                    href="/cars"
                    style={{ clipPath: CARD_CHAMFER }}
                    className="group flex flex-1 p-[1px] bg-gradient-to-br from-white/25 via-white/10 to-[#F2B84B]/35 hover:from-[#F2B84B] hover:via-[#F2B84B]/60 hover:to-[#F2B84B] transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <article
                      style={{ clipPath: CARD_CHAMFER }}
                      className="flex-1 w-full bg-zinc-950 overflow-hidden text-left flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black shrink-0 flex flex-col justify-between">
                        <Image
                          src={car.photo}
                          alt={car.photoAlt}
                          fill
                          sizes="(max-width: 640px) 300px, 345px"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 via-black/30 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                        />

                        <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 text-[11px] font-display font-bold uppercase tracking-[0.14em] text-zinc-200">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F2B84B]" />
                            {car.seasonTag}
                          </span>

                          <span className="font-display text-[22px] font-extrabold leading-none text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] group-hover:text-[#F2B84B] transition-colors duration-300">
                            0{idx + 1}
                          </span>
                        </div>

                        {rankBadge && (
                          <div className="relative z-10 px-4 pb-3.5 flex items-center">
                            <span className="btn-chamfer-sm inline-flex items-center gap-1.5 bg-[#F2B84B] px-3.5 py-1.5 text-[12.5px] font-display font-extrabold uppercase tracking-[0.1em] text-black shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
                              <Trophy
                                className="h-3.5 w-3.5 stroke-[2.4]"
                                aria-hidden="true"
                              />
                              {rankBadge}
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        className="h-[1px] w-full solar-horizon-line shrink-0"
                        aria-hidden="true"
                      />

                      <div className="p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-zinc-950 to-black">
                        <div>
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-zinc-400 line-clamp-1">
                            {car.competition}
                          </p>

                          <div className="mt-1 flex items-center justify-between gap-2">
                            <h3 className="font-display text-[21px] font-bold text-white group-hover:text-[#F2B84B] transition-colors">
                              {car.edition}
                            </h3>
                            <span className="h-7 w-7 rounded-full border border-white/20 group-hover:border-[#F2B84B] group-hover:bg-[#F2B84B] text-zinc-300 group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300">
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>

                          {car.highlight && (
                            <div className="mt-2.5 inline-flex items-start gap-1.5 text-[12.5px] font-semibold leading-snug text-[#F2B84B]">
                              <Award
                                className="h-3.5 w-3.5 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span className="line-clamp-2">
                                {car.highlight}
                              </span>
                            </div>
                          )}
                        </div>

                        <p className="mt-3 text-[13.5px] leading-[1.6] text-zinc-300 line-clamp-2 group-hover:text-white transition-colors">
                          {car.summary}
                        </p>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. VISION & SEVC 2027 — ASYMMETRICAL MISSION + NUMBERED TARGET LIST */}
      <section
        id="vision"
        className="relative w-full py-24 lg:py-32 border-b border-white/15 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(242,184,75,0.09),transparent_55%)]"
        />

        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F2B84B]/10 border border-[#F2B84B]/35 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#F2B84B] animate-pulse" />
              <span className="text-[11px] font-display font-bold uppercase tracking-[0.16em] text-[#F2B84B]">
                {VISION_2027.eyebrow}
              </span>
            </div>

            <h2 className="display-xl uppercase text-[clamp(2.1rem,4.2vw,3.5rem)] text-white leading-[1.03]">
              {VISION_2027.headline}
            </h2>

            <p className="mt-6 text-[16.5px] leading-[1.8] text-zinc-300 max-w-[60ch]">
              {VISION_2027.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/cars"
                className="btn-chamfer inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-7 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-all duration-200"
              >
                Explore 2026–27 Build
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/team"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#F2B84B] border-b border-white/30 hover:border-[#F2B84B] pb-1 transition-all duration-300"
              >
                Meet Active Squad
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="lg:col-span-5"
          >
            <div
              style={{ clipPath: CARD_CHAMFER }}
              className="p-[1px] bg-gradient-to-br from-[#F2B84B]/70 via-white/15 to-[#145A46]/70 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            >
              <div
                style={{ clipPath: CARD_CHAMFER }}
                className="bg-zinc-950/95 backdrop-blur-md p-6 sm:p-7 text-left"
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-[#F2B84B]">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    2026–27 Target List
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#F2B84B]/10 border border-[#F2B84B]/35 text-[10.5px] font-display font-bold uppercase tracking-[0.12em] text-[#F2B84B]">
                    {SEASON_TARGETS.length} Objectives
                  </span>
                </div>

                <div className="py-4">
                  <p className="font-display text-[20px] sm:text-[22px] font-bold text-white leading-snug">
                    {VISION_2027.targetEvent}
                  </p>
                  <p className="mt-1 text-[11.5px] uppercase tracking-[0.12em] text-zinc-400">
                    {SITE_META.college} · {SITE_META.city}
                  </p>
                </div>

                <div
                  className="h-[1px] w-full solar-horizon-line mb-4"
                  aria-hidden="true"
                />

                <ol className="divide-y divide-white/10">
                  {SEASON_TARGETS.map((target, idx) => (
                    <li
                      key={target.title}
                      className="group py-3.5 first:pt-1 last:pb-1 flex items-start gap-3 transition-colors"
                    >
                      <span className="font-display text-[15px] font-bold text-[#F2B84B] w-5 shrink-0 leading-snug">
                        {idx + 1}.
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-[14.5px] font-bold text-white leading-snug group-hover:text-[#F2B84B] transition-colors">
                            {target.title}
                          </h3>
                          <span className="px-2 py-0.5 bg-white/[0.04] border border-white/15 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-zinc-300 shrink-0 group-hover:border-[#F2B84B]/45 group-hover:text-[#F2B84B] transition-colors">
                            {target.status}
                          </span>
                        </div>

                        <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-400">
                          {target.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. METRICS — UNIFIED CENTER-ALIGNED TELEMETRY BAR (SINCE 2015) */}
      <section
        id="metrics"
        className="relative w-full py-24 lg:py-28 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div className="text-left">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                DJS Helios Overview
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Team <span className="text-[#F2B84B]">Metrics</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#F2B84B]/35 bg-[#F2B84B]/[0.06] text-[11px] font-display font-bold uppercase tracking-[0.14em] text-zinc-200 self-start sm:self-end">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2B84B]" />
              Recorded Since {SITE_META.founded} · {SITE_META.city}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            style={{ clipPath: CARD_CHAMFER }}
            className="p-[1px] bg-gradient-to-r from-[#F2B84B]/45 via-white/20 to-[#F2B84B]/45 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
          >
            <div
              style={{ clipPath: CARD_CHAMFER }}
              className="relative w-full bg-zinc-950/95 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(242,184,75,0.08),transparent_70%)]"
              />

              <div
                className="h-[1px] w-full solar-horizon-line"
                aria-hidden="true"
              />

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
                {COUNT_UP_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: EASE,
                    }}
                    className="group relative py-9 px-5 flex flex-col items-center justify-center text-center transition-colors duration-300 hover:bg-[#F2B84B]/[0.04]"
                  >
                    <span
                      aria-hidden="true"
                      className="mb-4 h-[2px] w-8 bg-[#F2B84B]/55 group-hover:w-14 group-hover:bg-[#F2B84B] transition-all duration-300"
                    />

                    <div className="w-full flex flex-col items-center justify-center text-center [&>*]:!text-center [&>*]:!items-center [&>*]:!mx-auto">
                      <CountUpStat
                        target={stat.target}
                        suffix={stat.suffix}
                        label={stat.label}
                        detail={stat.detail}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                className="h-[1px] w-full solar-horizon-line"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. OUR ACHIEVEMENTS — UP-SCROLLING FRAMED MILESTONES */}
      <AchievementsScrollSection />

      {/* 7. ENGINEERING DEPARTMENTS (RELEVANT HARDWARE & TEAM IMAGERY) */}
      <section
        id="departments"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Engineering Departments
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Six Vehicle <span className="text-[#F2B84B]">Divisions</span>
              </h2>
            </div>

            <Link
              href="/subsystems"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300 shrink-0 self-start sm:self-end"
            >
              Explore All Subsystems
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {DIVISIONS.map((div, idx) => (
              <motion.article
                key={div.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: EASE,
                }}
                className="group text-left transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 mb-4 border-b border-white/15 group-hover:border-[#F2B84B] transition-colors">
                  <Image
                    src={div.image}
                    alt={div.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="section-eyebrow text-[#F2B84B]">
                  Division {div.number} · {div.subtitle}
                </span>
                <h3 className="mt-1 font-display text-[20px] font-bold text-white">
                  {div.title}
                </h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CURRENT TEAM — UNCROPPED SQUAD PHOTO & CLEAN MEMBER PORTRAITS */}
      <section
        id="team"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Leadership &amp; Leads
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Current <span className="text-[#F2B84B]">Team</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href="/team"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#F2B84B] border-b border-white/30 hover:border-[#F2B84B] pb-1 transition-all duration-300"
              >
                Full Team
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/team?tab=past"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
              >
                Previous Teams (2016–26)
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Full Uncropped 2026–27 Team Group Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="mb-14 max-w-[1040px] mx-auto overflow-hidden bg-zinc-950 border border-white/15"
          >
            <Image
              src="/gallery/seasons/2026-27/photo-01.jpeg"
              alt="DJS Helios 2026–27 complete squad outside Dwarkadas J. Sanghvi College of Engineering"
              width={1600}
              height={1066}
              quality={95}
              sizes="(max-width: 1040px) 100vw, 1040px"
              className="w-full h-auto block"
            />
            <div className="px-5 py-3 bg-zinc-950 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-left">
              <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#F2B84B]">
                2026–27 Active Season · Competition at Start of 2027
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {SITE_META.college}
              </span>
            </div>
          </motion.div>

          {/* Member Portraits (No Links) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7">
            {CURRENT_SQUAD.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE }}
                className="flex flex-col items-center text-center border-t border-white/15 pt-4"
              >
                <div className="w-full flex items-center justify-start text-[12px] font-display font-bold text-[#F2B84B] mb-3">
                  <span>0{idx + 1}</span>
                </div>

                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-2 border-[#F2B84B]/70 bg-zinc-950 flex items-center justify-center font-display text-[28px] font-bold text-white">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="128px"
                      className={`object-cover ${member.photoPosition ?? "object-top"}`}
                    />
                  ) : (
                    member.initials
                  )}
                </div>
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B]">
                  {member.role}
                </span>
                <h3 className="mt-1 font-display text-[17px] font-bold text-white">
                  {member.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SPONSORS — SINGLE-LINE HEADING & LARGE CLEAR STUDIO-LIT PLATES */}
      <section
        id="sponsors"
        className="w-full py-24 lg:py-28 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-4"
          >
            <div className="text-left min-w-0">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Our Partners &amp; Sponsors
              </span>
              <h2 className="display-xl uppercase text-[clamp(1.75rem,3.2vw,2.75rem)] lg:whitespace-nowrap text-white">
                Backed By{" "}
                <span className="text-[#F2B84B]">Industry Leaders</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6 shrink-0 self-start lg:self-end">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-[#F2B84B] border-b border-white/30 hover:border-[#F2B84B] pb-1 transition-all duration-300"
              >
                Contact Workshop
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/partners"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
              >
                Become a Partner
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Chamfered Partner Marquee Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            style={{ clipPath: CARD_CHAMFER }}
            className="p-[1px] bg-gradient-to-r from-[#F2B84B]/45 via-white/20 to-[#F2B84B]/45 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div
              style={{ clipPath: CARD_CHAMFER }}
              className="relative w-full bg-zinc-950/95 overflow-hidden"
            >
              {/* Top Solar Horizon Line */}
              <div
                className="h-[1px] w-full solar-horizon-line"
                aria-hidden="true"
              />

              {/* Smooth Left/Right Edge Fades */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-zinc-950 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-zinc-950 to-transparent z-10"
              />

              {/* Rotating Dark Studio-Lit Carbon Plates */}
              <div
                aria-label="Rotating list of DJS Helios sponsors"
                className="relative w-full overflow-hidden py-10 sm:py-12"
              >
                <div className="animate-marquee-slow items-center hover:[animation-play-state:paused]">
                  {[...PARTNERS, ...PARTNERS].map((sponsor, idx) => (
                    <div
                      key={`${sponsor.name}-${idx}`}
                      className="group flex flex-col items-center justify-center px-5 sm:px-7 border-r border-white/10 shrink-0"
                    >
                      <div
                        style={{ clipPath: TILE_CHAMFER }}
                        className="p-[1px] bg-gradient-to-br from-white/25 via-white/12 to-[#F2B84B]/35 group-hover:from-[#F2B84B] group-hover:via-[#F2B84B]/60 group-hover:to-[#F2B84B] transition-all duration-300 group-hover:-translate-y-1 shadow-[0_14px_34px_rgba(0,0,0,0.85)]"
                      >
                        <div
                          style={{ clipPath: TILE_CHAMFER }}
                          className="relative w-[210px] sm:w-[250px] h-[104px] sm:h-[116px] bg-gradient-to-b from-zinc-900 to-black px-6 py-4 flex items-center justify-center overflow-hidden"
                        >
                          {/* Enhanced Studio Backlight so Dark & Bright Logos Stay Crisp */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.34)_0%,rgba(242,184,75,0.09)_50%,transparent_80%)] group-hover:opacity-100 opacity-95 transition-opacity"
                          />

                          <Image
                            src={sponsor.logo}
                            alt={sponsor.name}
                            width={230}
                            height={88}
                            className="relative z-10 max-h-[66px] sm:max-h-[76px] w-auto object-contain brightness-110 drop-shadow-[0_0_12px_rgba(255,255,255,0.55)] transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <span className="mt-3.5 font-display text-[14px] sm:text-[15.5px] font-bold uppercase tracking-[0.12em] text-white group-hover:text-[#F2B84B] transition-colors">
                        {sponsor.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Solar Horizon Line */}
              <div
                className="h-[1px] w-full solar-horizon-line"
                aria-hidden="true"
              />

              {/* Cohesive Sponsorship Strip */}
              <div className="px-6 sm:px-8 py-4 bg-black/70 flex items-center justify-start gap-2.5 text-left">
                <span className="h-2 w-2 rounded-full bg-[#F2B84B] shrink-0" />
                <p className="text-[12.5px] sm:text-[13px] text-zinc-300">
                  Supporting clean-sheet solar EV engineering, telemetry, and
                  national endurance racing since {SITE_META.founded}.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. MEDIA & PRESS COVERAGE AT LAST */}
      <section id="media" className="w-full py-24 lg:py-32">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-12 text-left"
          >
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              In The News
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Media &amp; <span className="text-[#F2B84B]">Press Coverage</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRESS_CLIPPINGS.slice(0, 3).map((clip, idx) => (
              <motion.button
                key={clip.title}
                type="button"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.09, ease: EASE }}
                onClick={() => {
                  setActiveClip(clip);
                  setClipZoomed(false);
                }}
                aria-label={`View full press clipping: ${clip.title}`}
                className="group border border-white/15 hover:border-[#F2B84B] bg-zinc-950/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(242,184,75,0.12)] text-left cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 border-b border-white/10 p-2">
                  <Image
                    src={clip.image}
                    alt={clip.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B]">
                    {clip.outlet} · {clip.year}
                  </span>
                  <h3 className="mt-1.5 font-display text-[17px] font-bold text-white leading-snug">
                    {clip.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {activeClip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeClip.title}
          onClick={() => {
            setActiveClip(null);
            setClipZoomed(false);
          }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-zinc-950 border border-white/20 p-4 sm:p-6"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setClipZoomed((z) => !z)}
                className="px-3 h-9 flex items-center justify-center rounded-full bg-black/80 border border-white/20 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:border-[#F2B84B] hover:text-[#F2B84B] transition-colors cursor-pointer"
              >
                {clipZoomed ? "Reset Zoom" : "Zoom In"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveClip(null);
                  setClipZoomed(false);
                }}
                aria-label="Close press clipping"
                className="h-9 w-9 flex items-center justify-center rounded-full bg-black/80 border border-white/20 text-white hover:border-[#F2B84B] hover:text-[#F2B84B] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div
              onClick={() => setClipZoomed((z) => !z)}
              className="relative w-full h-[65vh] sm:h-[75vh] bg-black overflow-auto cursor-zoom-in"
            >
              <Image
                src={activeClip.image}
                alt={activeClip.alt}
                fill
                sizes="90vw"
                className={`object-contain transition-transform duration-300 ${
                  clipZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                }`}
              />
            </div>
            <div className="mt-4 text-left">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B]">
                {activeClip.outlet} · {activeClip.year}
              </span>
              <h3 className="mt-1 font-display text-[18px] font-bold text-white">
                {activeClip.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}