"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sun, Award, Users } from "lucide-react";
import Hero from "./components/Hero";
import {
  SOLAR_ARCHITECTURE,
  KEY_HIGHLIGHTS,
  DIVISIONS,
  EDITIONS,
  CURRENT_SQUAD,
  PARTNERS,
  SITE_META,
} from "@/data/helios";
import { GALLERY_YEAR_GROUPS } from "@/data/gallery";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. SOLAR EV HERO */}
      <Hero />

      {/* 2. VISION & SOLAR POWERTRAIN ARCHITECTURE (DARK SOLAR SURFACE) */}
      <section className="w-full bg-[#0E1624] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 text-left">
              <span className="section-eyebrow text-[#FBBF24] block mb-3">
                Solar Mobility Mission
              </span>
              <h2 className="display-xl text-[clamp(2rem,3.6vw,3rem)] text-white">
                Clean sunlight into real track distance.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-slate-300">
                Formed in 2015 at {SITE_META.college}, DJS Helios brings
                undergraduates from Mechanical, Electronics, Information
                Technology, and Computer Engineering together to build one
                road-ready solar electric vehicle every competition cycle.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-[#FBBF24] hover:underline"
              >
                About DJS Helios
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5">
              {SOLAR_ARCHITECTURE.map((stage, idx) => (
                <motion.div
                  key={stage.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                  className="rounded-2xl bg-[#070B12] border border-white/10 p-6 flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#34D399]">
                        0{idx + 1} · {stage.label}
                      </span>
                      <Sun className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-white leading-snug">
                      {stage.value}
                    </h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.65] text-slate-300">
                    {stage.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPETITION TRACK RECORD & NUMBERS (WARM DAYLIGHT STONE) */}
      <section className="w-full bg-[#F7F6F2] text-[#0B121E] border-b border-[#0B121E]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#B45309] block mb-3">
                Proven On Track
              </span>
              <h2 className="display-xl text-[clamp(2rem,4vw,3.1rem)] text-[#0B121E]">
                A decade of national solar vehicle results.
              </h2>
            </div>
            <Link
              href="/legacy-achievements"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#B45309] hover:underline shrink-0"
            >
              Full Competition Record
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Meaningful Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {KEY_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white border border-[#0B121E]/10 p-6 text-left shadow-sm"
              >
                <div className="font-display text-[42px] font-bold leading-none text-[#0B121E]">
                  {stat.value}
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#475569]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Compact Competition Editions Showcase */}
          <div className="space-y-4">
            {EDITIONS.slice(0, 3).map((item) => (
              <div
                key={item.edition}
                className="rounded-2xl bg-white border border-[#0B121E]/10 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-3 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#070B12]">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-9 text-left">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="font-display text-[22px] font-bold text-[#0B121E]">
                      {item.edition}
                    </span>
                    <span className="text-[13px] font-semibold text-[#B45309]">
                      {item.competition}
                    </span>
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#047857]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    {item.highlight}
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#475569]">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIX SPECIALIZED DIVISIONS (CLEAN WHITE) */}
      <section className="w-full bg-white text-[#0B121E] border-b border-[#0B121E]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#047857] block mb-3">
                Six Subsystems
              </span>
              <h2 className="display-xl text-[clamp(2rem,4vw,3.1rem)] text-[#0B121E]">
                Every system engineered and built by students.
              </h2>
            </div>
            <Link
              href="/subsystems"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#B45309] hover:underline shrink-0"
            >
              Explore All Subsystems
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="group rounded-2xl overflow-hidden bg-[#F7F6F2] border border-[#0B121E]/10 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B12]">
                  <Image
                    src={div.image}
                    alt={div.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-left flex-1 flex flex-col">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B45309]">
                    Division {div.number}
                  </span>
                  <h3 className="mt-1.5 font-display text-[21px] font-bold text-[#0B121E]">
                    {div.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
                    {div.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. YEAR-WISE GALLERY ARCHIVE PREVIEW (DARK CARBON) */}
      <section className="w-full bg-[#070B12] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#FBBF24] block mb-3">
                Workshop To Track Gallery
              </span>
              <h2 className="display-xl text-[clamp(2rem,4vw,3.1rem)] text-white">
                Documented season by season, from 2017 to 2027.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-6 py-3 text-[14px] font-semibold text-[#070B12] transition-colors shrink-0"
            >
              Open Full Year-Wise Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-10">
            {GALLERY_YEAR_GROUPS.filter((g) => g.key !== "all").map((group) => (
              <div
                key={group.key}
                className="rounded-xl bg-[#0E1624] border border-white/10 px-4 py-4 text-left"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#34D399] block">
                  Season
                </span>
                <span className="font-display text-[17px] font-bold text-white mt-1 block">
                  {group.shortLabel}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#0E1624]">
              <Image
                src="/gallery/proof-1.jpeg"
                alt="DJS Helios team gathered around their solar electric vehicle"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#0E1624]">
              <Image
                src="/gallery/proof-3.jpeg"
                alt="Pit lane preparation before endurance trials"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#0E1624]">
              <Image
                src="/gallery/trophy-1.jpeg"
                alt="DJS Helios championship trophy and award"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 6. CURRENT LEADERSHIP & SQUAD (WARM DAYLIGHT STONE) */}
      <section className="w-full bg-[#F7F6F2] text-[#0B121E] border-b border-[#0B121E]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left max-w-2xl">
              <span className="section-eyebrow text-[#B45309] block mb-3">
                Leadership &amp; Team
              </span>
              <h2 className="display-xl text-[clamp(2rem,4vw,3.1rem)] text-[#0B121E]">
                The students carrying the solar build forward.
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#B45309] hover:underline shrink-0"
            >
              Meet Full Team &amp; Alumni
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mb-8 rounded-2xl bg-[#070B12] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                {SITE_META.facultyAdvisor.role}
              </span>
              <h3 className="font-display text-[24px] font-bold mt-1">
                {SITE_META.facultyAdvisor.name}
              </h3>
              <p className="text-[14px] text-slate-300 mt-1">
                {SITE_META.facultyAdvisor.department}
              </p>
            </div>
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#34D399]">
              <Users className="h-4 w-4" aria-hidden="true" />
              Guided continuously since founding in 2015
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CURRENT_SQUAD.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-white border border-[#0B121E]/10 p-6 flex items-center gap-4 text-left"
              >
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#070B12] text-[#FBBF24] font-display text-[20px] font-bold border border-[#F59E0B]/30"
                >
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#B45309] block">
                    {member.role}
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-[#0B121E] mt-0.5">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-[#475569] mt-0.5">
                    {member.division}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARTNERS & SPONSORSHIP CTA (WHITE + CARBON BAND) */}
      <section className="w-full bg-white text-[#0B121E]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-28">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-eyebrow text-[#047857] block mb-3">
              Supported By Industry Leaders
            </span>
            <h2 className="display-xl text-[clamp(1.9rem,3.6vw,2.75rem)] text-[#0B121E]">
              Backed by partners in solar energy, simulation, and design.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-xl bg-[#F7F6F2] border border-[#0B121E]/10 h-24 px-5 flex items-center justify-center"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={120}
                  height={44}
                  className="object-contain max-h-10 w-auto"
                />
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#070B12] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 solar-cell-grid border border-white/10">
            <div className="text-left max-w-xl">
              <span className="section-eyebrow text-[#FBBF24] block mb-2">
                Partner With DJS Helios
              </span>
              <h3 className="display-xl text-[clamp(1.7rem,3vw,2.5rem)] text-white">
                Put your brand on India&apos;s next championship solar car.
              </h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-slate-300">
                100% of corporate and technical contributions go directly into
                monocrystalline solar modules, batteries, chassis steel, and
                national race entries.
              </p>
            </div>
            <Link
              href="/partners"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-8 py-4 text-[15px] font-semibold text-[#070B12] transition-colors shrink-0"
            >
              View Tiers &amp; Brochure
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
