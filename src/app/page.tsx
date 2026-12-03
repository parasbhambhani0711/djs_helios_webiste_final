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
import { GALLERY_ITEMS } from "@/data/gallery";

const EASE = [0.22, 1, 0.36, 1] as const;

const SCROLL_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about-us", label: "About Us" },
  { id: "our-cars", label: "Our Cars" },
  { id: "vision", label: "Vision" },
  { id: "numbers", label: "Impact" },
  { id: "achievements", label: "Achievements" },
  { id: "departments", label: "Departments" },
  { id: "sponsors", label: "Sponsors" },
  { id: "gallery", label: "Gallery" },
  { id: "team", label: "Team" },
  { id: "connect", label: "Connect" },
];

const ABOUT_COLLAGE = [
  {
    src: "/archive/team-2025-26.jpg",
    alt: "DJS Helios Season 2025–26 team outside Dwarkadas J. Sanghvi College of Engineering",
  },
  {
    src: "/archive/workshop-welding-sparks.jpg",
    alt: "Chromoly spaceframe welding inside the DJS Helios workshop",
  },
  {
    src: "/archive/sevc-2026-side.jpg",
    alt: "DJS Helios solar car #11 competing on track at SEVC 2026",
  },
  {
    src: "/archive/champions-2018-trophies.jpg",
    alt: "DJS Helios 2018 championship squad holding overall national trophies",
  },
];

export default function Home() {
  const featuredCars = EDITIONS.slice(0, 4);
  const rotatingGalleryPhotos = GALLERY_ITEMS.filter(
    (item) => item.type === "image"
  ).slice(0, 10);

  return (
    <div className="w-full flex flex-col bg-black text-white">
      {/* Thin Right-Side Scroll Line with Small White Section Names */}
      <ScrollSectionNav sections={SCROLL_SECTIONS} />

      {/* 1. CENTERED HERO WITH LIGHTER RACE/CAR VIDEO */}
      <Hero />

      {/* 2. ABOUT US + SIDE PHOTOS + VIEW FULL STORY */}
      <section
        id="about-us"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 text-left"
          >
            <span className="section-eyebrow text-[#FACC15] block mb-3">
              About Us
            </span>
            <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Mumbai&apos;s student pioneers of solar electric racing.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-zinc-300">
              Founded in {SITE_META.founded} at {SITE_META.college}, DJS Helios
              became the first student committee in {SITE_META.city} to design,
              manufacture, and race a solar-powered electric vehicle from a
              clean sheet.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-zinc-300">
              From sweeping overall titles in 2018 to national Cost and Design
              podiums in Coimbatore, every weld, circuit board, and solar cell
              string is built in-house by undergraduates.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-[#FACC15] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] hover:bg-[#FACC15] hover:text-black transition-colors"
              >
                View Full Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Nicely Fitted 4-Photo Side Collage */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                <Image
                  src={ABOUT_COLLAGE[0].src}
                  alt={ABOUT_COLLAGE[0].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
                <Image
                  src={ABOUT_COLLAGE[1].src}
                  alt={ABOUT_COLLAGE[1].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 pt-6 sm:pt-8">
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
                <Image
                  src={ABOUT_COLLAGE[2].src}
                  alt={ABOUT_COLLAGE[2].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                <Image
                  src={ABOUT_COLLAGE[3].src}
                  alt={ABOUT_COLLAGE[3].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CARS — SIDE-BY-SIDE VERTICAL STACKS + VIEW ALL PAST CARS LINK BESIDE HEADING */}
      <section
        id="our-cars"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#FACC15] block mb-3">
                Our Cars
              </span>
              <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Solar editions built season after season.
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
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950 border-b border-white/15">
                  <Image
                    src={car.photo}
                    alt={car.photoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FACC15]">
                    {car.seasonTag}
                  </span>
                </div>

                <div className="pt-4">
                  <h3 className="font-display text-[22px] font-bold text-white">
                    {car.edition}
                  </h3>
                  <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FACC15]">
                    {car.competition}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-zinc-400">
                    {car.summary}
                  </p>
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
            <span className="section-eyebrow text-[#FACC15] block mb-3">
              {VISION_2027.eyebrow}
            </span>
            <h2 className="display-xl text-[clamp(2rem,4vw,3.3rem)] text-white">
              {VISION_2027.headline}
            </h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-zinc-300 max-w-[64ch]">
              {VISION_2027.summary}
            </p>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
              Active Target · {VISION_2027.targetEvent}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. ANIMATED COUNT-UP NUMBERS (OPEN BOXLESS WHITE + YELLOW) */}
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

      {/* 6. OUR ACHIEVEMENTS — VERTICAL FULL-LENGTH THIN STACKS + LINK */}
      <section
        id="achievements"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#FACC15] block mb-3">
                Our Achievements
              </span>
              <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Milestones earned across India&apos;s solar racing circuits.
              </h2>
            </div>

            <Link
              href="/legacy-achievements"
              className="inline-flex items-center gap-2 border border-[#FACC15] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] hover:bg-[#FACC15] hover:text-black transition-colors shrink-0 self-start sm:self-end"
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
                  <span className="font-display text-[26px] font-bold text-white block leading-none">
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
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950">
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

      {/* 7. DEPARTMENTS SUB-SECTION */}
      <section
        id="departments"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#FACC15] block mb-3">
                Engineering Departments
              </span>
              <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Six specialized divisions powering one solar car.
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
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 mb-4 border-b border-white/15">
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

      {/* 8. ROTATING SPONSORS MARQUEE (ALL 8 SPONSORS, CLEAR BG ON BLACK) */}
      <section
        id="sponsors"
        className="w-full py-20 lg:py-24 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              Our Partners &amp; Sponsors
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-white">
              Backed by industry leaders driving solar mobility.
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

        {/* Continuous Clear-Background Sponsor Name Marquee */}
        <div
          aria-label="Rotating list of DJS Helios sponsors"
          className="relative w-full overflow-hidden py-6 border-y border-white/10"
        >
          <div className="animate-marquee-slow items-center">
            {[...PARTNERS, ...PARTNERS].map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-${idx}`}
                className="group flex flex-col items-start justify-center px-10 sm:px-14 border-r border-white/10"
              >
                <span className="font-display text-[26px] sm:text-[34px] font-bold uppercase tracking-[0.06em] text-white group-hover:text-[#FACC15] transition-colors whitespace-nowrap drop-shadow-[0_2px_14px_rgba(255,255,255,0.12)]">
                  {sponsor.name}
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-zinc-400 group-hover:text-zinc-200 transition-colors whitespace-nowrap">
                  {sponsor.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ROTATING GALLERY STRIP + LINK TO FULL YEAR-WISE GALLERY */}
      <section
        id="gallery"
        className="w-full py-24 lg:py-28 border-b border-white/15 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              Visual Archive
            </span>
            <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              From workshop welds to track endurance runs.
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors shrink-0 self-start sm:self-end"
          >
            View Year-Wise Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Smooth Auto-Rotating Photo Strip */}
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-gallery gap-4">
            {[...rotatingGalleryPhotos, ...rotatingGalleryPhotos].map(
              (item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href="/gallery"
                  className="group relative w-[300px] sm:w-[360px] aspect-[16/10] shrink-0 overflow-hidden bg-zinc-950 mr-4 block"
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} (${item.yearLabel})`}
                    fill
                    sizes="360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 text-left">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FACC15] block">
                      {item.yearLabel}
                    </span>
                    <span className="font-display text-[15px] font-bold text-white">
                      {item.title}
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* 10. TEAM SPOTLIGHT (CIRCULAR SOLO FRAMES + PREV TEAM LINKS) */}
      <section
        id="team"
        className="w-full py-24 lg:py-28 border-b border-white/15"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#FACC15] block mb-2">
                Leadership &amp; Squad
              </span>
              <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                Guided by {SITE_META.facultyAdvisor.name}. Driven by students.
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-[#FACC15] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#FACC15] transition-colors"
              >
                Current Squad
              </Link>
              <Link
                href="/team?tab=past"
                className="inline-flex items-center gap-2 border border-[#FACC15] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FACC15] hover:bg-[#FACC15] hover:text-black transition-colors"
              >
                Previous Teams (2022–25)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {CURRENT_SQUAD.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center text-center"
              >
                <div
                  aria-hidden="true"
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-[#FACC15]/70 bg-zinc-950 flex items-center justify-center font-display text-[26px] font-bold text-white shadow-[0_0_24px_rgba(250,204,21,0.08)]"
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONNECT WITH US (SKYLARK-INSPIRED CLEAN EDITORIAL CLOSING) */}
      <section id="connect" className="w-full py-24 lg:py-32">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 text-left">
            <span className="section-eyebrow text-[#FACC15] block mb-3">
              Connect With Us
            </span>
            <h2 className="display-xl text-[clamp(2.3rem,5vw,4.1rem)] text-white max-w-3xl">
              Join the drive toward clean solar electric mobility.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-zinc-300 max-w-[56ch]">
              Whether you are an industry sponsor backing our SEVC 2027 build,
              an engineering supplier, or media covering student innovation at{" "}
              {SITE_META.college}, our workshop doors are open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/partners"
                className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/35 hover:border-[#FACC15] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#FACC15] transition-colors"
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
