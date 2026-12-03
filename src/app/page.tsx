"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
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
  { src: "/archive/esvc-red-track-4k.jpg", alt: "Solar electric car dynamic run on track" },
  { src: "/hall-of-fame/timeline/2026.jpg", alt: "SEVC 2026 solar electric vehicle" },
];

export default function Home() {
  const featuredCars = EDITIONS.slice(0, 4);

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
                className="inline-flex items-center gap-2 border border-[#F2B84B] px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:bg-[#F2B84B] hover:text-black transition-colors"
              >
                View Full Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Loose Slanted Up-and-Down 3 Team Photos Shifted Cleanly Right */}
          <div className="lg:col-span-7 lg:pl-12 pt-4 pb-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 items-center">
              <div className="relative aspect-[3/4] -translate-y-4 -rotate-3 overflow-hidden bg-zinc-950 border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
                <Image
                  src="/archive/team-2025-26.jpg"
                  alt="DJS Helios Season 2025–26 full squad"
                  fill
                  sizes="(max-width: 1024px) 33vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] translate-y-6 rotate-2 overflow-hidden bg-zinc-950 border border-[#F2B84B]/70 shadow-[0_24px_50px_rgba(0,0,0,0.85)] z-10">
                <Image
                  src="/archive/champions-2018-trophies.jpg"
                  alt="DJS Helios 2018 championship squad holding overall trophies and solar car"
                  fill
                  sizes="(max-width: 1024px) 33vw, 22vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] -translate-y-3 rotate-3 overflow-hidden bg-zinc-950 border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
                <Image
                  src="/archive/team-red-jackets-2025.jpg"
                  alt="DJS Helios squad on track wearing racing team jackets"
                  fill
                  sizes="(max-width: 1024px) 33vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR FLEET — EQUAL HEIGHT & WIDTH EDITORIAL FRAMES */}
      <section
        id="our-cars"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-zinc-400 block mb-1.5">
                Our Fleet
              </span>
              <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Solar <span className="text-[#F2B84B]">Editions</span>
              </h2>
            </div>

            <Link
              href="/cars"
              className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B] pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              View All Past Cars
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredCars.map((car, idx) => (
              <motion.article
                key={car.edition}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="group h-full flex flex-col justify-between text-left border border-white/15 bg-black/75 hover:border-[#F2B84B] transition-colors"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                    <Image
                      src={car.photo}
                      alt={car.photoAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="h-[1px] w-full solar-horizon-line" aria-hidden="true" />
                  <div className="p-5">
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
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-white/10">
                  <Link
                    href="/cars"
                    className="inline-flex items-center gap-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B] group-hover:translate-x-1 transition-transform"
                  >
                    Edition Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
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

      {/* 5. BY THE NUMBERS (NAMED SECTION + SCROLL-TRIGGERED MOVING COUNT-UP) */}
      <section
        id="numbers"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="text-left mb-12">
            <span className="section-eyebrow text-zinc-400 block mb-1.5">
              Team Metrics
            </span>
            <h2 className="display-xl uppercase text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              By The <span className="text-[#F2B84B]">Numbers</span>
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
              className="inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-black transition-colors shrink-0 self-start sm:self-end"
            >
              View Year-Wise Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Crisp Architectural Perimeter Bracket Frame (Zero Speedsters/Karting Slashes) */}
          <div className="relative p-3 sm:p-4 border border-white/15 bg-black/50">
            <span aria-hidden="true" className="hidden sm:block absolute -top-2 -left-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -top-2 -right-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -left-2 text-[#F2B84B] font-mono text-sm select-none">+</span>
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -right-2 text-[#F2B84B] font-mono text-sm select-none">+</span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <Link
                href="/gallery"
                aria-label="Open full year-wise gallery"
                className="group lg:col-span-7 relative min-h-[420px] sm:min-h-[600px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
              >
                <Image
                  src={HOME_GALLERY_SHOWCASE[0].src}
                  alt={HOME_GALLERY_SHOWCASE[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                <Link
                  href="/gallery"
                  aria-label="Open track runs in gallery"
                  className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[290px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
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
                  className="group relative aspect-[16/10] lg:aspect-auto lg:min-h-[290px] overflow-hidden bg-zinc-950 border border-white/10 hover:border-[#F2B84B] transition-colors block"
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
              className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B] pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              Explore All Subsystems
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {DIVISIONS.map((div) => (
              <article key={div.id} className="group text-left">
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

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-[#F2B84B] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#F2B84B] transition-colors"
              >
                Full Team &amp; Advisor
              </Link>
              <Link
                href="/team?tab=past"
                className="inline-flex items-center gap-2 border border-[#F2B84B] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B] hover:bg-[#F2B84B] hover:text-black transition-colors"
              >
                Previous Teams (2022–25)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7">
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

                <div
                  aria-hidden="true"
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-[#F2B84B]/70 group-hover:border-[#F2B84B] bg-zinc-950 flex items-center justify-center font-display text-[28px] font-bold text-white transition-colors"
                >
                  {member.initials}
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
            className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B] pb-1 transition-colors shrink-0 self-start sm:self-end"
          >
            Become a Partner
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/partners"
                className="inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-black transition-colors"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/35 hover:border-[#F2B84B] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#F2B84B] transition-colors"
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
