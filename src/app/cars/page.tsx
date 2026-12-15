"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Trophy,
} from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, VISION_2027 } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

const CARD_CHAMFER =
  "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)";

const NEXT_BUILD_PILLARS = [
  "Primary Chassis & Aero Livery",
  "Solar Array & Battery R&D",
  "SEVC 2027 National Grid Branding",
];

function getRankBadge(highlight?: string): string | null {
  if (!highlight) return null;

  const airMatch = highlight.match(/(?:All India Rank|AIR)\s*[-#]?\s*(\d+)/i);
  if (airMatch) return `AIR ${airMatch[1]}`;

  if (/Overall\s+Champion|National\s+Champion/i.test(highlight)) {
    return "1ST · NATIONAL CHAMPIONS";
  }

  const overallMatch = highlight.match(
    /\b(1st|2nd|3rd|\d+th)\s*(?:Overall|Place|Rank|Position)/i
  );
  if (overallMatch) {
    const pos = overallMatch[1].toUpperCase();
    return pos === "1ST" ? "1ST OVERALL" : `${pos} OVERALL`;
  }

  const rankNumMatch = highlight.match(/\bRank\s*[-#]?\s*(\d+)/i);
  if (rankNumMatch) return `RANK #${rankNumMatch[1]}`;

  const ordinalMatch = highlight.match(/\b(1st|2nd|3rd|\d+th)\b/i);
  if (ordinalMatch) return `${ordinalMatch[1].toUpperCase()} PLACE`;

  return highlight.split("·")[0].trim();
}

export default function CarsPage() {
  // Inverted order: Version 01 (earliest prototype) -> Latest edition
  const chronologicalEditions = [...EDITIONS].reverse();

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <SubpageHeader
        label="Vehicle Archive · Version 01 to Latest"
        title="Every DJS Helios solar electric edition, 2017 to 2026."
        description="Follow our clean-sheet engineering progression from our debut 2017 prototype through seven competitive generations—leading directly into our 2027 build."
      />

      {/* Chronological Fleet Showcase (Version 01 -> Latest) */}
      <section
        aria-label="Chronological solar vehicle editions"
        className="w-full pt-16 sm:pt-20 pb-8"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          {/* Section Header & Progression Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 mb-12 border-b border-white/15"
          >
            <div className="text-left">
              <span className="section-eyebrow text-[#F2B84B] block mb-1.5">
                Engineering Evolution · {chronologicalEditions.length} Generations
              </span>
              <h2 className="display-xl uppercase text-[clamp(1.9rem,3.6vw,2.9rem)] text-white">
                Version 01 to <span className="text-[#F2B84B]">Latest Build</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-zinc-950 border border-white/15 text-[11.5px] font-display font-bold uppercase tracking-[0.14em] text-zinc-300 self-start md:self-end">
              <span className="text-zinc-400">2017 Debut</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#F2B84B]"
                aria-hidden="true"
              />
              <span className="text-white">2026 Latest</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#F2B84B]"
                aria-hidden="true"
              />
              <span className="text-[#F2B84B]">2027 Next Build</span>
            </div>
          </motion.div>

          {/* Vertical Timeline + Large Vehicle Cards */}
          <div className="relative">
            {/* Clean Solid Timeline Spine on Desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-[23px] top-8 bottom-0 w-px bg-white/20"
            />

            <div className="space-y-12 lg:space-y-16">
              {chronologicalEditions.map((item, idx) => {
                const rankBadge = getRankBadge(item.highlight);
                const isLatest = idx === chronologicalEditions.length - 1;
                const versionNumber = String(idx + 1).padStart(2, "0");

                return (
                  <motion.article
                    key={item.edition}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="relative lg:pl-16"
                  >
                    {/* Timeline Version Node (Desktop) */}
                    <div
                      aria-hidden="true"
                      className={`hidden lg:flex absolute left-0 top-7 h-12 w-12 items-center justify-center rounded-full border font-display text-[13px] font-extrabold tracking-wider ${
                        isLatest
                          ? "border-[#F2B84B] bg-[#F2B84B] text-black"
                          : "border-white/25 bg-black text-zinc-200"
                      }`}
                    >
                      {versionNumber}
                    </div>

                    {/* Clean Chamfered Vehicle Card (No Artificial Glows) */}
                    <div
                      style={{ clipPath: CARD_CHAMFER }}
                      className={`group p-[1px] transition-colors duration-300 ${
                        isLatest
                          ? "bg-[#F2B84B]/70"
                          : "bg-white/15 hover:bg-[#F2B84B]/55"
                      }`}
                    >
                      <div
                        style={{ clipPath: CARD_CHAMFER }}
                        className="bg-zinc-950 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                      >
                        {/* Large Vehicle Image Column (7 Cols) */}
                        <div className="lg:col-span-7 relative min-h-[270px] sm:min-h-[360px] lg:min-h-[430px] overflow-hidden bg-black flex flex-col justify-between">
                          <Image
                            src={item.photo}
                            alt={item.photoAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />

                          {/* Subtle Edge Legibility Gradients */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 to-transparent"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent"
                          />

                          {/* Top Badges: Version + Season + Latest Tag */}
                          <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-2.5">
                            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/85 border border-white/20 font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-zinc-100">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#F2B84B]" />
                              Version {versionNumber} · {item.seasonTag}
                            </span>

                            {isLatest && (
                              <span className="inline-flex items-center px-3 py-1 bg-black/85 border border-[#F2B84B] font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F2B84B]">
                                Latest Edition
                              </span>
                            )}
                          </div>

                          {/* Overlaid Rank Trophy Badge */}
                          {rankBadge && (
                            <div className="relative z-10 p-4 sm:p-6 flex items-center">
                              <span className="btn-chamfer-sm inline-flex items-center gap-2 bg-[#F2B84B] px-4 py-2 text-[13px] sm:text-[14px] font-display font-extrabold uppercase tracking-[0.11em] text-black">
                                <Trophy
                                  className="h-4 w-4 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                                {rankBadge}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Vehicle Specs & Highlighted Rank Column (5 Cols) */}
                        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-left bg-zinc-950 border-t lg:border-t-0 lg:border-l border-white/15">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                              {item.competition}
                            </p>

                            <h3 className="mt-1.5 display-xl uppercase text-[clamp(1.75rem,2.8vw,2.35rem)] text-white leading-tight group-hover:text-[#F2B84B] transition-colors">
                              {item.edition}
                            </h3>

                            {/* Dedicated Highlighted Rank Banner */}
                            {item.highlight && (
                              <div className="mt-4 p-3.5 bg-white/[0.03] border-l-4 border-[#F2B84B] flex items-start gap-3">
                                <Award
                                  className="h-5 w-5 text-[#F2B84B] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <div>
                                  <span className="block font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2B84B]">
                                    Competition Standing
                                  </span>
                                  <p className="mt-0.5 font-display text-[15px] sm:text-[16px] font-bold text-white leading-snug">
                                    {item.highlight}
                                  </p>
                                </div>
                              </div>
                            )}

                            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-zinc-300">
                              {item.summary}
                            </p>
                          </div>

                          {/* Key Engineering Highlights */}
                          {item.highlights && item.highlights.length > 0 && (
                            <ul className="mt-6 pt-5 border-t border-white/15 space-y-2.5">
                              {item.highlights.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 text-[13.5px] text-zinc-200"
                                >
                                  <Check
                                    className="h-4 w-4 text-[#F2B84B] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Continuation: Next Build Sponsorship Proposal (SEVC 2027) */}
      <section
        aria-label="Sponsor next build for SEVC 2027"
        className="w-full pt-8 pb-24 lg:pb-28"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="relative lg:pl-16">
            {/* Clean Vertical Continuation Line from Latest Car into Edition 08 */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-[23px] -top-8 h-16 w-px bg-[#F2B84B]"
            />

            {/* Solid Edition 08 Node */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute left-0 top-7 h-12 w-12 items-center justify-center rounded-full border-2 border-[#F2B84B] bg-black font-display text-[13px] font-extrabold tracking-wider text-[#F2B84B]"
            >
              0{chronologicalEditions.length + 1}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.65, ease: EASE }}
              className="bg-zinc-950 border border-white/20 border-l-4 border-l-[#F2B84B]"
            >
              <div className="p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
                {/* Left Proposal Copy */}
                <div className="text-left max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 font-display text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F2B84B] mb-3">
                    <span>Edition 0{chronologicalEditions.length + 1}</span>
                    <span className="h-px w-6 bg-white/25" aria-hidden="true" />
                    <span>In Active Development · 2026–27</span>
                  </div>

                  <h2 className="display-xl uppercase text-[clamp(1.75rem,3.4vw,2.65rem)] text-white leading-[1.08]">
                    {VISION_2027.targetEvent}
                  </h2>

                  <p className="mt-2.5 font-display text-[13.5px] font-bold uppercase tracking-[0.12em] text-zinc-300">
                    Continuing the Legacy — Partner With Us for Our 2027 Race Car
                  </p>

                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.8] text-zinc-300">
                    {VISION_2027.summary}
                  </p>
                </div>

                {/* Right Crisp Architectural CTA Block */}
                <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                  <Link
                    href="/partners"
                    className="btn-chamfer group inline-flex items-center gap-3 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-black transition-all duration-200"
                  >
                    <span>Sponsor Next Build</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-[#F2B84B] border-b border-white/25 hover:border-[#F2B84B] pb-0.5 transition-colors"
                  >
                    Discuss Sponsorship Tiers
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Clean Engineering Scope Footer Strip */}
              <div className="border-t border-white/15 bg-black/50 px-7 sm:px-10 lg:px-12 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {NEXT_BUILD_PILLARS.map((pillar, i) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2.5 text-[12px] font-medium text-zinc-300"
                  >
                    <span className="font-display font-bold text-[#F2B84B]">
                      0{i + 1}
                    </span>
                    <span className="text-white/25" aria-hidden="true">
                      /
                    </span>
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}