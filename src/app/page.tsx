"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, Mail } from "lucide-react";
import Hero from "./components/Hero";
import CountUpStat from "./components/CountUpStat";
import ScrollSectionNav from "./components/ScrollSectionNav";
import {
  COUNT_UP_STATS,
  CURRENT_SQUAD,
  DIVISIONS,
  EDITIONS,
  PARTNERS,
  SITE_META,
  VISION_2027,
} from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

const SCROLL_SECTIONS = [
  { id: "about-us", label: "About Us" },
  { id: "our-cars", label: "Our Cars" },
  { id: "vision", label: "Vision" },
  { id: "numbers", label: "Numbers" },
  { id: "achievements", label: "Achievements" },
  { id: "gallery", label: "Gallery" },
  { id: "departments", label: "Departments" },
  { id: "team", label: "Team" },
  { id: "sponsors", label: "Sponsors" },
  { id: "connect", label: "Connect" },
];

const HOME_GALLERY_SHOWCASE = [
  { src: "/archive/esvc-2018-arch-car.jpg", alt: "2018 overall championship car at ESVC" },
  { src: "/gallery/trophy-2.jpeg", alt: "National endurance and podium trophies" },
  { src: "/departments/ssb.jpg", alt: "Double-wishbone front suspension and coilover damper" },
  { src: "/archive/esvc-red-track-4k.jpg", alt: "Solar electric car dynamic run on track" },
  { src: "/gallery/cleared-sticker.jpeg", alt: "Technical scrutineering pass sticker" },
  { src: "/hall-of-fame/timeline/2026.jpg", alt: "SEVC 2026 solar electric vehicle" },
  { src: "/archive/team-2025-26.jpg", alt: "DJS Helios Season 2025–26 team" },
  { src: "/hall-of-fame/timeline/2024&2025.jpg", alt: "2024–25 competition solar car with trophies" },
  { src: "/gallery/trophy-1.jpeg", alt: "2018 championship trophy" },
];

export default function Home() {
  const featuredCars = EDITIONS.slice(0, 4);

  return (
    <div className="w-full flex flex-col text-white">
      <ScrollSectionNav sections={SCROLL_SECTIONS} />

      {/* 1. CENTERED HERO WITH LIGHTER RACE/CAR VIDEO */}
      <Hero />

      {/* 2. ABOUT US + 1+2 ASYMMETRIC FEATURE GRID (PDKART-INSPIRED) */}
      <section
        id="about-us"
        className="relative w-full py-24 lg:py-32 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 text-left"
          >
            <span className="section-eyebrow italic text-zinc-400 block mb-1">
              About Us
            </span>
            <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3rem)] text-white">
              Mumbai&apos;s <span className="text-[#FACC15]">Solar Racing</span>{" "}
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
                className="btn-chamfer inline-flex items-center gap-2 border border-[#FACC15] px-7 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] hover:bg-[#FACC15] hover:text-black transition-colors"
              >
                View Full Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* 1 Large Featured Frame + 2 Stacked Frames */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-12 sm:col-span-7 relative min-h-[280px] sm:min-h-[380px] overflow-hidden bg-zinc-950 frame-chamfer border-b-2 border-[#FACC15]">
              <Image
                src="/archive/esvc-red-track-4k.jpg"
                alt="DJS Helios solar electric race car competing on track"
                fill
                sizes="(max-width: 1024px) 100vw, 36vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-2 w-14 speed-ticks"
              />
            </div>

            <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
              <div className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-zinc-950 frame-chamfer">
                <Image
                  src="/archive/team-2025-26.jpg"
                  alt="DJS Helios Season 2025–26 full squad"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-zinc-950 frame-chamfer">
                <Image
                  src="/archive/champions-2018-trophies.jpg"
                  alt="DJS Helios 2018 overall national championship sweep"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CARS — SLANTED PARALLELOGRAM FRAMES + ANGLED SOLAR-YELLOW NAMEPLATES */}
      <section
        id="our-cars"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow italic text-zinc-400 block mb-1">
                Our Fleet
              </span>
              <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-[#FACC15]">
                Solar Editions
              </h2>
            </div>

            <Link
              href="/cars"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FACC15] hover:text-white border-b border-[#FACC15] pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              View All Past Cars
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car, idx) => (
              <motion.article
                key={car.edition}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="group flex flex-col text-left"
              >
                <div className="relative">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950 slant-photo">
                    <Image
                      src={car.photo}
                      alt={car.photoAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {/* Angled Motorsport Nameplate */}
                  <div className="relative -mt-6 mx-2 bg-[#FACC15] text-black px-3.5 py-2 slant-photo flex items-center justify-between gap-2 shadow-lg">
                    <span className="font-display italic font-bold text-[15px] uppercase tracking-[0.04em]">
                      {car.edition}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.1em] opacity-80">
                      {car.seasonTag}
                    </span>
                  </div>
                </div>

                <div className="pt-4 px-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-zinc-300">
                    {car.competition}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-zinc-400">
                    {car.summary}
                  </p>
                  <Link
                    href="/cars"
                    className="mt-3 inline-flex items-center gap-1.5 font-display italic text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] group-hover:translate-x-1 transition-transform"
                  >
                    <span aria-hidden="true">&gt;&gt;&gt;</span> Edition Details
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISION & SEVC 2027 (OPEN BOXLESS EDITORIAL STATEMENT) */}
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
            className="border-l-2 border-[#FACC15] pl-6 sm:pl-10 max-w-4xl text-left"
          >
            <span className="section-eyebrow italic text-zinc-400 block mb-2">
              {VISION_2027.eyebrow}
            </span>
            <h2 className="display-xl italic uppercase text-[clamp(2rem,4vw,3.3rem)] text-white">
              {VISION_2027.headline}
            </h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-zinc-300 max-w-[64ch]">
              {VISION_2027.summary}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="inline-block h-2 w-10 speed-ticks" aria-hidden="true" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FACC15]">
                Active Target · {VISION_2027.targetEvent}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. MOVING COUNT-UP NUMBERS */}
      <section
        id="numbers"
        className="w-full py-20 lg:py-24 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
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

      {/* 6. OUR ACHIEVEMENTS — FULL-WIDTH THIN VERTICAL STACKS + BOX-FREE TEXT LINK */}
      <section
        id="achievements"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow italic text-zinc-400 block mb-1">
                Our Achievements
              </span>
              <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-[#FACC15]">
                National Track Record
              </h2>
            </div>

            <Link
              href="/legacy-achievements"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FACC15] hover:text-white border-b border-[#FACC15] pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              View All Achievements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-white/15 divide-y divide-white/15">
            {EDITIONS.map((item, idx) => (
              <motion.article
                key={item.edition}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-white/[0.025] transition-colors px-2 -mx-2"
              >
                <div className="lg:col-span-3 text-left">
                  <span className="font-display italic text-[26px] font-bold text-white block leading-none">
                    {item.edition}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    {item.competition}
                  </span>
                </div>

                <div className="lg:col-span-6 text-left">
                  <h3 className="inline-flex items-center gap-2 font-display text-[18px] font-bold text-[#FACC15]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.highlight}</span>
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-zinc-300">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 frame-chamfer">
                    <Image
                      src={item.photo}
                      alt={item.photoAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY (CHAMFERED TALL FRAMES, NO TEXT OVERLAYS) */}
      <section
        id="gallery"
        className="w-full py-24 lg:py-28 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <span className="section-eyebrow italic text-zinc-400 block mb-1">
              Visual Archive
            </span>
            <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Workshop &amp; <span className="text-[#FACC15]">Track Frames</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="btn-chamfer inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-7 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors shrink-0 self-start sm:self-end"
          >
            View Year-Wise Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-black to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-black to-transparent z-10"
          />

          <div className="animate-marquee-gallery">
            {[...HOME_GALLERY_SHOWCASE, ...HOME_GALLERY_SHOWCASE].map(
              (item, idx) => (
                <Link
                  key={`${item.src}-${idx}`}
                  href="/gallery"
                  aria-label="Open full year-wise gallery"
                  className="group relative w-[250px] sm:w-[290px] h-[390px] sm:h-[460px] shrink-0 overflow-hidden bg-zinc-950 frame-chamfer border border-white/15 hover:border-[#FACC15] transition-colors mr-5 block"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* 8. ENGINEERING DEPARTMENTS */}
      <section
        id="departments"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow italic text-zinc-400 block mb-1">
                Engineering Departments
              </span>
              <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-[#FACC15]">
                Six Vehicle Divisions
              </h2>
            </div>

            <Link
              href="/subsystems"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FACC15] hover:text-white border-b border-[#FACC15] pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              Explore All Subsystems
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {DIVISIONS.map((div) => (
              <article key={div.id} className="group text-left">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 mb-4 frame-chamfer border-b-2 border-white/15 group-hover:border-[#FACC15] transition-colors">
                  <Image
                    src={div.image}
                    alt={div.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="section-eyebrow text-[#FACC15]">
                  Division {div.number}
                </span>
                <h3 className="mt-1 font-display text-[20px] font-bold text-white">
                  {div.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-zinc-400">
                  {div.subtitle}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CURRENT TEAM (CIRCULAR SOLO FRAMES + MOTORSPORT NUMBERS + CORNER ARROWS) */}
      <section
        id="team"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow italic text-zinc-400 block mb-1">
                Leadership &amp; Leads
              </span>
              <h2 className="display-xl italic uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Current <span className="text-[#FACC15]">Team</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/team"
                className="btn-chamfer inline-flex items-center gap-2 border border-white/30 hover:border-[#FACC15] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#FACC15] transition-colors"
              >
                Full Team &amp; Advisor
              </Link>
              <Link
                href="/team?tab=past"
                className="btn-chamfer inline-flex items-center gap-2 border border-[#FACC15] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] hover:bg-[#FACC15] hover:text-black transition-colors"
              >
                Previous Teams (2022–25)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {CURRENT_SQUAD.map((member, idx) => (
              <Link
                key={member.name}
                href="/team"
                className="group relative flex flex-col items-center text-center"
              >
                <div className="w-full flex items-center justify-between text-[11px] font-display font-bold text-zinc-500 mb-3 px-1">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#FACC15] transition-colors"
                    aria-hidden="true"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-[#FACC15]/70 group-hover:border-[#FACC15] bg-zinc-950 flex items-center justify-center font-display italic text-[28px] font-bold text-white transition-colors"
                >
                  {member.initials}
                </div>
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FACC15]">
                  {member.role}
                </span>
                <h3 className="mt-1 font-display text-[17px] font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-[12px] text-zinc-400 mt-0.5">
                  {member.division}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SPONSORS ABOVE CONNECT WITH US */}
      <section
        id="sponsors"
        className="w-full py-20 lg:py-24 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <span className="section-eyebrow italic text-zinc-400 block mb-1">
              Our Partners &amp; Sponsors
            </span>
            <h2 className="font-display italic uppercase text-[28px] sm:text-[34px] font-bold text-white">
              Backed By <span className="text-[#FACC15]">Industry Leaders</span>
            </h2>
          </div>

          <Link
            href="/partners"
            className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FACC15] hover:text-white border-b border-[#FACC15] pb-1 transition-colors shrink-0 self-start sm:self-end"
          >
            Become a Partner
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          aria-label="Rotating list of DJS Helios sponsors"
          className="relative w-full overflow-hidden py-8 border-y border-white/10"
        >
          <div className="animate-marquee-slow items-center">
            {[...PARTNERS, ...PARTNERS].map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-${idx}`}
                className="group flex flex-col items-center justify-center px-10 sm:px-14 border-r border-white/10"
              >
                <div className="h-12 flex items-center justify-center mb-2.5">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={160}
                    height={48}
                    className="max-h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="font-display text-[13px] font-bold uppercase tracking-[0.12em] text-zinc-200 group-hover:text-[#FACC15] transition-colors whitespace-nowrap">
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
            <span className="section-eyebrow italic text-zinc-400 block mb-2">
              Connect With Us
            </span>
            <h2 className="display-xl italic uppercase text-[clamp(2.3rem,5vw,4.1rem)] text-white max-w-3xl">
              Join The Drive Toward{" "}
              <span className="text-[#FACC15]">Solar Mobility.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-zinc-300 max-w-[56ch]">
              Whether you are an industry sponsor backing our SEVC 2027 build,
              an engineering supplier, or media covering student innovation at{" "}
              {SITE_META.college}, our workshop doors are open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/partners"
                className="btn-chamfer inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-chamfer inline-flex items-center gap-2 border border-white/35 hover:border-[#FACC15] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#FACC15] transition-colors"
              >
                Contact Workshop
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                className="inline-flex items-center gap-2 text-[17px] font-semibold text-white hover:text-[#FACC15] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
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
