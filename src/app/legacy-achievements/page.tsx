"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView } from "framer-motion";
import { ArrowRight, Check, Newspaper } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { COUNT_UP_STATS, PRESS_CLIPPINGS } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

const METRICS_OUTER_CLIP = {
  clipPath: "polygon(22px 0, 100% 0, 100% 100%, 0 100%, 0 22px)",
} as const;

const METRICS_INNER_CLIP = {
  clipPath: "polygon(21.5px 0, 100% 0, 100% 100%, 0 100%, 0 21.5px)",
} as const;

interface MetricCardProps {
  target: number;
  suffix: string;
  label: string;
  detail: string;
  accent?: boolean;
}

function MetricCard({
  target,
  suffix,
  label,
  detail,
  accent = false,
}: MetricCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!isInView || !valueRef.current) return;
    const node = valueRef.current;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = `${target}${suffix}`;
      return;
    }

    const controls = animate(0, target, {
      duration: 1.15,
      ease: EASE,
      onUpdate(latest) {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
      onComplete() {
        node.textContent = `${target}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, target, suffix]);

  return (
    <div
      ref={cardRef}
      className="bg-[#070709] px-6 py-10 sm:px-7 sm:py-12 flex flex-col items-center text-center"
    >
      <span
        aria-hidden="true"
        className="mb-5 block h-[2px] w-5 bg-[#F2B84B]/80"
      />
      <span
        ref={valueRef}
        className={`font-display text-[clamp(2.25rem,3.6vw,3.1rem)] font-bold leading-none tracking-tight tabular-nums ${
          accent ? "text-[#F2B84B]" : "text-white"
        }`}
      >
        {target}
        {suffix}
      </span>
      <h3 className="mt-4 font-display text-[14.5px] sm:text-[15.5px] font-bold text-[#F2B84B] leading-snug max-w-[200px]">
        {label}
      </h3>
      <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.6] text-zinc-400 max-w-[220px]">
        {detail}
      </p>
    </div>
  );
}

const AWARD_PHOTOS = [
  {
    src: "/legacy/1.jpeg",
    title: "SEVC 2026 — National Competition Stage",
    caption:
      "Representing DJSCE at the Solar Electric Vehicle Championship, taking our student-built solar car onto the national racing grid.",
    alt: "SEVC 2026 event banner for DJS Helios",
  },
  {
    src: "/legacy/2.png",
    title: "The Line Up — Pre-Run Grid Check",
    caption:
      "Driver strapped in and crew aligned around the vehicle for final pre-run checks before rolling out onto the dynamic circuit.",
    alt: "DJS Helios crew and driver lined up around the solar electric vehicle on track",
  },
  {
    src: "/legacy/3.png",
    title: "Endurance — Trackside Celebration",
    caption:
      "The full race crew celebrating around the car after pushing through the endurance event on the national stage.",
    alt: "DJS Helios team members celebrating beside their solar car after the endurance round",
  },
  {
    src: "/legacy/4.png",
    title: "Sunset Lap — Dynamic Track Run",
    caption:
      "On-track testing and final dynamic laps as the solar car runs through the circuit during golden hour.",
    alt: "Split-frame view of the DJS Helios solar electric vehicle running sunset laps on track",
  },
  {
    src: "/legacy/5.jpeg",
    title: "Technical Scrutineering Clearance",
    caption:
      "Official scrutineering approval sticker confirming the vehicle passed safety, electrical, and technical inspection for track runs.",
    alt: "Cleared technical inspection sticker mounted on the DJS Helios solar car",
  },
  {
    src: "/legacy/6-new.png",
    title: "Podium Honors & Special Awards",
    caption:
      "Team members holding trophies awarded for standout engineering, execution, and on-track performance.",
    alt: "DJS Helios team members holding trophies won at competition",
  },
  {
    src: "/legacy/7.png",
    title: "Championship Trophy Collection",
    caption:
      "Hardware earned across national solar electric vehicle competitions — from overall championship titles to dynamic and technical awards.",
    alt: "Collection of DJS Helios championship and podium trophies displayed on a table",
  },
];

interface MediaStory {
  id: string;
  outlet: string;
  headline: string;
  date: string;
  badge: string;
  footerTag: string;
  summary: string;
  highlights: string[];
  matchKeywords: string[];
  fallbackIndex: number;
}

const FEATURED_MEDIA_STORY: MediaStory = {
  id: "news2",
  outlet: "State Leadership Showcase",
  headline: "DJS Helios Solar Innovation Presented to State Leadership",
  date: "2018",
  badge: "Lead Feature Article",
  footerTag: "State Leadership Summit",
  summary:
    "Team DJS Helios presenting their custom solar vehicle technology and championship trophies directly to Maharashtra State Leadership at an official tech summit.",
  highlights: [
    "Honored by Chief Minister Devendra Fadnavis at state tech showcase",
    "Recognized for pioneering student EV research in Maharashtra",
    "Demonstrated custom solar array & chassis innovation",
  ],
  matchKeywords: ["leadership", "chief minister", "fadnavis", "state", "summit"],
  fallbackIndex: 0,
};

const GRID_MEDIA_STORIES: MediaStory[] = [
  {
    id: "news1",
    outlet: "National Educational Press",
    headline: "25 Engineering Students Build Zero-Emission Solar Car in 9 Months",
    date: "2017",
    badge: "Make In India Pioneer",
    footerTag: "Press Archive",
    summary:
      "Featured DJSCE Mechanical, Electronics & Production students for constructing a dual-charging 45 km/h solar vehicle without ready-made imported equipment.",
    highlights: [
      "Built by 25 DJSCE students in 9 months without external equipment",
      "Dual solar & electrical simultaneous charge-and-drive system",
      "Promoted Make in India mission for affordable clean mobility",
    ],
    matchKeywords: ["25", "9 months", "educational", "make in india"],
    fallbackIndex: 1,
  },
  {
    id: "news3",
    outlet: "Free Press Journal",
    headline:
      "Runs on Solar & Electricity: Mumbai's First Student Solar Automobile",
    date: "2017",
    badge: "FPJ Special Feature",
    footerTag: "Press Archive",
    summary:
      "Highlighted DJS Helios as the first engineering group from Mumbai to build a dual-powered electric solar car capable of an 80 km operational radius.",
    highlights: [
      "First engineering team from Mumbai to build a dual solar-electric vehicle",
      "Capable of 80 km operational range at 45 km/h top speed",
      "Charges exposed to sunlight even while parked or on the move",
    ],
    matchKeywords: ["free press", "fpj", "mumbai"],
    fallbackIndex: 2,
  },
  {
    id: "news4",
    outlet: "DNA India",
    headline:
      "DJS Helios Wins International Accolades & Sweeps Dual Championships",
    date: "2018",
    badge: "DNA National Press",
    footerTag: "Press Archive",
    summary:
      "Covered DJS Helios dominating both the Indo Asian Solar Challenge (IASC 2018) and ESVC 2018 to establish Asia-Pacific student leadership.",
    highlights: [
      "Covered DJS Helios winning IASC 2018 & ESVC 2018 titles",
      "Praised by DJSCE Principal Dr. Hari Vasudevan for student excellence",
      "Set milestone for World Solar Challenge technical preparation",
    ],
    matchKeywords: ["dna", "accolades", "iasc"],
    fallbackIndex: 3,
  },
  {
    id: "news5",
    outlet: "Regional Media & Technology Press",
    headline:
      "Futuristic Clean Mobility: Student Solar Vehicle Achieving 45 km/h Speed",
    date: "2017 – 2018",
    badge: "Regional Tech Feature",
    footerTag: "Press Archive",
    summary:
      "Detailed regional coverage analyzing the structural cost-efficiency, 4-hour solar charging time, and battery power controller developed by DJS Helios.",
    highlights: [
      "Detailed 4-hour solar vs 1-hour electrical charging dynamics",
      "Highlighted low-cost lightweight composite chassis engineering",
      "Ranked among Asia's top competitive entries at ESVC",
    ],
    matchKeywords: ["regional", "45 km", "clean mobility"],
    fallbackIndex: 4,
  },
];

function resolveClippingImage(story: MediaStory, usedIndices: Set<number>) {
  // 1. Try matching existing PRESS_CLIPPINGS entry by outlet/title keywords
  const matchedIdx = PRESS_CLIPPINGS.findIndex((clip, idx) => {
    if (usedIndices.has(idx)) return false;
    const haystack = `${clip.outlet} ${clip.title} ${clip.alt}`.toLowerCase();
    return story.matchKeywords.some((kw) => haystack.includes(kw));
  });

  if (matchedIdx !== -1) {
    usedIndices.add(matchedIdx);
    return {
      src: PRESS_CLIPPINGS[matchedIdx].image,
      alt: PRESS_CLIPPINGS[matchedIdx].alt || story.headline,
    };
  }

  // 2. Fallback to the next unused clipping in PRESS_CLIPPINGS
  const fallbackIdx =
    !usedIndices.has(story.fallbackIndex) && PRESS_CLIPPINGS[story.fallbackIndex]
      ? story.fallbackIndex
      : PRESS_CLIPPINGS.findIndex((_, idx) => !usedIndices.has(idx));

  if (fallbackIdx !== -1 && PRESS_CLIPPINGS[fallbackIdx]) {
    usedIndices.add(fallbackIdx);
    return {
      src: PRESS_CLIPPINGS[fallbackIdx].image,
      alt: PRESS_CLIPPINGS[fallbackIdx].alt || story.headline,
    };
  }

  return {
    src: PRESS_CLIPPINGS[0]?.image ?? "/legacy/7.png",
    alt: story.headline,
  };
}

export default function LegacyAchievementsPage() {
  const usedIndices = new Set<number>();
  const featuredMedia = {
    ...FEATURED_MEDIA_STORY,
    media: resolveClippingImage(FEATURED_MEDIA_STORY, usedIndices),
  };
  const gridMedia = GRID_MEDIA_STORIES.map((story) => ({
    ...story,
    media: resolveClippingImage(story, usedIndices),
  }));

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <SubpageHeader
        label="Results & Heritage"
        title="Every achievement earned on track and in front of judges."
        description="From completing every dynamic round on national debut in 2017 to holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles simultaneously in 2018."
        backHref="/#achievements"
      />

      {/* Team Metrics (Matches Home Page Overview Section) */}
      <section className="w-full border-b border-white/15 py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-10 text-left"
          >
            <div className="flex items-center gap-3 mb-2.5">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[#F2B84B] shrink-0"
              />
              <span className="font-display text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F2B84B]">
                DJS Helios Overview
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase tracking-tight leading-none">
                <span className="text-white">Team </span>
                <span className="text-[#F2B84B]">Metrics</span>
              </h2>

              <div className="flex items-center gap-3 font-display text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                <span aria-hidden="true" className="h-5 w-px bg-white/30" />
                <span>Recorded Since 2015 · Mumbai</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
            className="p-px bg-gradient-to-br from-[#F2B84B]/65 via-white/15 to-white/12"
            style={METRICS_OUTER_CLIP}
          >
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10"
              style={METRICS_INNER_CLIP}
            >
              {COUNT_UP_STATS.map((stat, idx) => (
                <MetricCard
                  key={stat.label}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                  detail={stat.detail}
                  accent={idx === 0}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trophy & Track Documentation — Stacked 1 → 7 Uncropped Showcase */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div className="text-left">
              <span className="section-eyebrow text-[#F2B84B] block mb-2">
                Trophies &amp; Scrutineering
              </span>
              <h2 className="display-xl uppercase text-[clamp(1.85rem,3.4vw,2.6rem)] text-white">
                Proof from the paddock
              </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              Open Complete Gallery
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          <div className="space-y-8">
            {AWARD_PHOTOS.map((photo, idx) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.55,
                  ease: EASE,
                }}
                className="group bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/70 overflow-hidden text-left grid grid-cols-1 lg:grid-cols-12 transition-colors duration-300"
              >
                {/* Full Uncropped Image Viewport */}
                <div className="lg:col-span-7 h-[340px] sm:h-[440px] lg:h-[520px] w-full bg-[#050608] border-b lg:border-b-0 lg:border-r border-white/15 p-3 sm:p-5 overflow-hidden">
                  <div className="relative h-full w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Enlarged Editorial Title & Caption */}
                <figcaption className="lg:col-span-5 border-l-4 border-l-[#F2B84B] lg:border-l-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-display text-[13px] font-bold tracking-[0.18em] text-[#F2B84B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-8 bg-[#F2B84B]/70"
                    />
                  </div>

                  <h3 className="font-display text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-white leading-[1.18] tracking-tight group-hover:text-[#F2B84B] transition-colors">
                    {photo.title}
                  </h3>

                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-zinc-400">
                    {photo.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Media Coverage (1 Lead Hero Feature + 4 Grid Articles) */}
      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 text-left"
          >
            <div>
              <span className="section-eyebrow text-[#F2B84B] block mb-2">
                Media Recognition
              </span>
              <h2 className="display-xl uppercase text-[clamp(1.85rem,3.4vw,2.6rem)] text-white">
                Press coverage across seasons
              </h2>
            </div>
            <span className="text-[12px] font-display font-semibold uppercase tracking-[0.14em] text-zinc-400">
              Verified Print &amp; Dignitary Features
            </span>
          </motion.div>

          <div className="space-y-8">
            {/* 1. Top Lead Feature Banner */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE }}
              className="group bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-300"
            >
              {/* Left Clipping Image */}
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto min-h-[280px] sm:min-h-[340px] bg-black overflow-hidden border-b lg:border-b-0 lg:border-r border-white/15">
                <Image
                  src={featuredMedia.media.src}
                  alt={featuredMedia.media.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 to-transparent"
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 bg-black/85 border border-[#F2B84B]/50 px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B84B]">
                    <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredMedia.outlet}
                  </span>

                  <span className="bg-black/85 border border-white/20 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-200">
                    {featuredMedia.date}
                  </span>
                </div>
              </div>

              {/* Right Editorial Story */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between text-left">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#F2B84B]/12 border-l-2 border-[#F2B84B] font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B84B] mb-4">
                    {featuredMedia.badge}
                  </span>

                  <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-white leading-snug group-hover:text-[#F2B84B] transition-colors">
                    {featuredMedia.headline}
                  </h3>

                  <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-[1.75] text-zinc-300">
                    {featuredMedia.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-white/12 space-y-2.5">
                    {featuredMedia.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-[#F2B84B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3.5 border-t border-white/12 flex items-center justify-between font-display text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                  <span>{featuredMedia.footerTag}</span>
                  <span className="text-[#F2B84B]">Verified Coverage</span>
                </div>
              </div>
            </motion.article>

            {/* 2. Balanced 2-Column Grid for Remaining 4 Press Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gridMedia.map((news, idx) => (
                <motion.article
                  key={news.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 2) * 0.08,
                    ease: EASE,
                  }}
                  className="group bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/70 overflow-hidden flex flex-col justify-between text-left transition-colors duration-300"
                >
                  <div>
                    {/* Clipping Image Tile */}
                    <div className="relative w-full aspect-[16/9] bg-black border-b border-white/15 overflow-hidden">
                      <Image
                        src={news.media.src}
                        alt={news.media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 to-transparent"
                      />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-black/85 border border-[#F2B84B]/45 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#F2B84B]">
                          <Newspaper className="h-3 w-3" aria-hidden="true" />
                          {news.outlet}
                        </span>

                        <span className="bg-black/85 border border-white/20 px-2.5 py-1 font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-zinc-200">
                          {news.date}
                        </span>
                      </div>
                    </div>

                    {/* Article Copy & Bullet Highlights */}
                    <div className="p-6 sm:p-7">
                      <span className="inline-block px-2.5 py-1 bg-[#F2B84B]/10 border-l-2 border-[#F2B84B] font-display text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F2B84B] mb-3.5">
                        {news.badge}
                      </span>

                      <h3 className="font-display text-[20px] sm:text-[21px] font-bold text-white leading-snug group-hover:text-[#F2B84B] transition-colors">
                        {news.headline}
                      </h3>

                      <p className="mt-3 text-[14px] leading-[1.72] text-zinc-300">
                        {news.summary}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                        {news.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-[13px] text-zinc-300"
                          >
                            <Check
                              className="h-3.5 w-3.5 text-[#F2B84B] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 sm:px-7 pb-6">
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                      <span>{news.footerTag}</span>
                      <span className="text-[#F2B84B]/90">
                        Verified Article
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}