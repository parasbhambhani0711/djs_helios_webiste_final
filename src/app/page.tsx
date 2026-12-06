"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, X } from "lucide-react";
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

const SCROLL_SECTIONS = [
  { id: "about-us", label: "About Us" },
  { id: "our-cars", label: "Our Cars" },
  { id: "vision", label: "Vision" },
  { id: "metrics", label: "Metrics" },
  { id: "achievements", label: "Achievements" },
  { id: "gallery", label: "Gallery" },
  { id: "departments", label: "Departments" },
  { id: "team", label: "Team" },
  { id: "media", label: "News" },
  { id: "sponsors", label: "Sponsors" },
  { id: "connect", label: "Connect" },
];

const HOME_GALLERY_SHOWCASE = [
  { src: "/gallery/seasons/2017-18/photo-02.jpg", alt: "DJS Helios 2017–18 championship car Merlin with track crew" },
  { src: "/archive/esvc-red-track-4k.jpg", alt: "Solar electric car dynamic run on track" },
  { src: "/hall-of-fame/timeline/2024&2025.jpg", alt: "DJS Helios 2024–25 competition car and trophies" },
];

export default function Home() {
  const editionsTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeClip, setActiveClip] = useState<(typeof PRESS_CLIPPINGS)[number] | null>(null);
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
    const step = Math.max(320, el.clientWidth * 0.72);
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

      {/* 2. ABOUT US — STAGGERED TILTED TEAM PHOTOS SHIFTED RIGHT */}
      <section
        id="about-us"
        className="relative w-full py-24 lg:py-32 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 text-left"
          >
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              About Us
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3rem)] text-white">
              Mumbai&apos;s <span className="text-[#F2B84B]">Solar Racing</span>{" "}
              Pioneers.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-zinc-300">
              Founded in {SITE_META.founded} at {SITE_META.college}, DJS Helios
              became the first student committee in {SITE_META.city} to design,
              manufacture, and race a solar-powered electric vehicle from a
              clean sheet.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-zinc-300">
              From sweeping overall national titles in 2018 to podium finishes
              in Coimbatore and SEVC 2026, every weld, circuit, and solar string
              is built inside our workshop by undergraduates.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
              >
                View Full Story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Wide, Thick Overlapping Editorial Photography */}
          <div className="lg:col-span-7 lg:pl-8 pt-2 pb-4">
            <div className="flex flex-col">
              <div className="relative w-[92%] sm:w-[84%] ml-auto aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] -rotate-1 transition-transform duration-500 hover:rotate-0">
                <Image
                  src="/archive/team-2025-26.jpg"
                  alt="DJS Helios 2025–26 competition squad behind Vehicle #11"
                  fill
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  className="object-cover object-[50%_38%]"
                />
              </div>
              <div className="relative w-[86%] sm:w-[78%] mr-auto -mt-10 sm:-mt-16 aspect-[16/10] overflow-hidden bg-zinc-950 border-2 border-[#F2B84B]/75 shadow-[0_28px_65px_rgba(0,0,0,0.92)] rotate-1 z-10 transition-transform duration-500 hover:rotate-0">
                <Image
                  src="/archive/champions-2018-trophies.jpg"
                  alt="DJS Helios championship squad holding national trophies beside solar car"
                  fill
                  sizes="(max-width: 1024px) 86vw, 44vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR FLEET — ALL 6 EDITIONS IN ONE HORIZONTAL ROW + ARROWS */}
      <section
        id="our-cars"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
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
          </div>

          <div
            ref={editionsTrackRef}
            className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x px-4 py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {EDITIONS.map((car, idx) => (
              <motion.article
                key={car.edition}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                className="group w-[280px] sm:w-[310px] shrink-0 snap-start -skew-x-3 flex flex-col text-left border border-white/20 bg-zinc-950/90 hover:border-[#F2B84B] hover:shadow-[0_18px_40px_rgba(242,184,75,0.08)] transition-all duration-300 ease-out overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                  <div className="absolute inset-0 skew-x-3 scale-[1.08] overflow-hidden">
                    <Image
                      src={car.photo}
                      alt={car.photoAlt}
                      fill
                      sizes="340px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="h-[1px] w-full solar-horizon-line" aria-hidden="true" />
                <div className="p-5 flex-1 flex flex-col skew-x-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B]">
                      {car.seasonTag}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-[20px] font-bold text-white">
                    {car.edition}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400 line-clamp-1">
                    {car.competition}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-zinc-300 line-clamp-3">
                    {car.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISION & SEVC 2027 */}
      <section
        id="vision"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="border-l border-[#F2B84B] pl-6 sm:pl-10 max-w-4xl text-left"
          >
            <span className="section-eyebrow text-zinc-400 block mb-2">
              {VISION_2027.eyebrow}
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,4vw,3.3rem)] text-white">
              {VISION_2027.headline}
            </h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-zinc-300 max-w-[64ch]">
              {VISION_2027.summary}
            </p>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#F2B84B]">
              Active Campaign · {VISION_2027.targetEvent}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. METRICS (NAMED SECTION + SCROLL-TRIGGERED MOVING COUNT-UP) */}
      <section
        id="metrics"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="text-left mb-12">
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              DJS Helios Overview
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Team <span className="text-[#F2B84B]">Metrics</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {COUNT_UP_STATS.map((stat) => (
              <CountUpStat
                key={stat.label}
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
                detail={stat.detail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR ACHIEVEMENTS — UP-SCROLLING FRAMED MILESTONES */}
      <AchievementsScrollSection />

      {/* 7. GALLERY — FULL-WIDTH TALL 1+2 SHOWCASE WITH AMBIENT SOLAR GLOW */}
      <section
        id="gallery"
        className="relative w-full py-24 lg:py-32 border-b border-white/15 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-solar-glow"
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Visual Archive
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Solar <span className="text-[#F2B84B]">Gallery</span>
              </h2>
            </div>

            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300 shrink-0 self-start sm:self-end"
            >
              View Year-Wise Gallery
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          {/* Tight Polished Gallery Showcase Frame */}
          <div className="relative p-2 border border-white/15 bg-black/60">
            <span aria-hidden="true" className="hidden sm:block absolute -top-2 -left-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -top-2 -right-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -left-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -right-2 text-[#F2B84B] font-mono text-sm select-none">+</span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
              <Link
                href="/gallery"
                aria-label="Open full year-wise gallery"
                className="group lg:col-span-7 relative min-h-[420px] sm:min-h-[590px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
              >
                <Image
                  src={HOME_GALLERY_SHOWCASE[0].src}
                  alt={HOME_GALLERY_SHOWCASE[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
                <Link
                  href="/gallery"
                  aria-label="Open track runs in gallery"
                  className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[289px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
                >
                  <Image
                    src={HOME_GALLERY_SHOWCASE[1].src}
                    alt={HOME_GALLERY_SHOWCASE[1].alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <Link
                  href="/gallery"
                  aria-label="Open SEVC gallery archive"
                  className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[289px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
                >
                  <Image
                    src={HOME_GALLERY_SHOWCASE[2].src}
                    alt={HOME_GALLERY_SHOWCASE[2].alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ENGINEERING DEPARTMENTS (RELEVANT HARDWARE & TEAM IMAGERY) */}
      <section
        id="departments"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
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
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {DIVISIONS.map((div) => (
              <article key={div.id} className="group text-left transition-transform duration-300 hover:-translate-y-1">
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CURRENT TEAM (CIRCLES · NO EXTRA LINES BELOW NAME) */}
      <section
        id="team"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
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
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/team?tab=past"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300"
              >
                Previous Teams (2016–26)
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Current 2026-27 Team Group Photograph (Crisp Native 4:3 Landscape) */}
          <div className="mb-12 relative aspect-[16/9] max-h-[480px] w-full overflow-hidden bg-zinc-950 border border-white/15">
            <Image
              src="/gallery/seasons/2026-27/photo-01.jpeg"
              alt="DJS Helios 2026–27 complete squad outside Dwarkadas J. Sanghvi College of Engineering"
              fill
              quality={95}
              sizes="(max-width: 1160px) 100vw, 1160px"
              className="object-cover object-[50%_38%] scale-125"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
            />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-left">
              <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#F2B84B]">
                2026–27 Active Season · Competition at Start of 2027
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7">
            {CURRENT_SQUAD.map((member, idx) => (
              <Link
                key={member.name}
                href="/team"
                className="group relative flex flex-col items-center text-center border-t border-white/15 pt-4 hover:border-[#F2B84B] transition-colors"
              >
                <div className="w-full flex items-center justify-between text-[12px] font-display font-bold text-[#F2B84B] mb-3">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#F2B84B] transition-colors"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-2 border-[#F2B84B]/70 group-hover:border-[#F2B84B] bg-zinc-950 flex items-center justify-center font-display text-[28px] font-bold text-white transition-colors">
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
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9.5 MEDIA & PRESS COVERAGE ABOVE SPONSORS */}
      <section
        id="media"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="mb-12 text-left">
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              In The News
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Media &amp; <span className="text-[#F2B84B]">Press Coverage</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRESS_CLIPPINGS.slice(0, 3).map((clip) => (
              <button
                key={clip.title}
                type="button"
                onClick={() => {
                  setActiveClip(clip);
                  setClipZoomed(false);
                }}
                aria-label={`View full press clipping: ${clip.title}`}
                className="group border border-white/15 hover:border-[#F2B84B] bg-zinc-950/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(242,184,75,0.12)] text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-white/10">
                  <Image
                    src={clip.image}
                    alt={clip.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center scale-110 transition-transform duration-500 group-hover:scale-125"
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
              </button>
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

      {/* 10. SPONSORS — TALLER SECTION + ZOOMED LOGOS & NAMES */}
      <section
        id="sponsors"
        className="w-full py-28 lg:py-36 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              Our Partners &amp; Sponsors
            </span>
            <h2 className="font-display uppercase text-[32px] sm:text-[42px] font-bold text-white">
              Backed By <span className="text-[#F2B84B]">Industry Leaders</span>
            </h2>
          </div>

          <Link
            href="/partners"
            className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-all duration-300 shrink-0 self-start sm:self-end"
          >
            Become a Partner
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div
          aria-label="Rotating list of DJS Helios sponsors"
          className="relative w-full overflow-hidden py-14 border-y border-white/15"
        >
          <div className="animate-marquee-slow items-center">
            {[...PARTNERS, ...PARTNERS].map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-${idx}`}
                className="group flex flex-col items-center justify-center px-12 sm:px-16 border-r border-white/15"
              >
                <div className="h-20 sm:h-24 flex items-center justify-center mb-4">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={240}
                    height={92}
                    className="max-h-20 sm:max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="font-display text-[18px] sm:text-[22px] font-bold uppercase tracking-[0.12em] text-white group-hover:text-[#F2B84B] transition-colors whitespace-nowrap">
                  {sponsor.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONNECT WITH US */}
      <section id="connect" className="w-full py-24 lg:py-32">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 text-left">
            <span className="section-eyebrow text-zinc-400 block mb-2">
              Connect With Us
            </span>
            <h2 className="display-xl uppercase text-[clamp(2.3rem,5vw,4.1rem)] text-white max-w-3xl">
              Join The Drive Toward{" "}
              <span className="text-[#F2B84B]">Solar Mobility.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-zinc-300 max-w-[56ch]">
              Whether you are an industry sponsor backing our SEVC 2027 build,
              an engineering supplier, or media covering student innovation at{" "}
              {SITE_META.college}, our workshop doors are open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/partners"
                className="btn-chamfer inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-all duration-200"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:text-[#F2B84B] border-b border-white/35 hover:border-[#F2B84B] pb-1 transition-all duration-300"
              >
                Contact Workshop
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 text-left space-y-5 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-1">
                Direct Email
              </span>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 text-[17px] font-semibold text-white hover:text-[#F2B84B] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#F2B84B]" aria-hidden="true" />
                {SITE_META.email}
              </a>
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 block mb-1">
                Location
              </span>
              <p className="text-[14px] leading-relaxed text-zinc-300">
                {SITE_META.college}, Vile Parle (West), {SITE_META.city} 400056
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
