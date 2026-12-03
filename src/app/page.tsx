"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Compass, Sparkles } from "lucide-react";
import Hero from "./components/Hero";
import CountUpStat from "./components/CountUpStat";
import {
  COUNT_UP_STATS,
  EDITIONS,
  VISION_2027,
  SITE_META,
} from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

const ABOUT_COLLAGE = [
  {
    src: "/gallery/proof-1.jpeg",
    alt: "DJS Helios students beside their solar electric vehicle",
  },
  {
    src: "/departments/chassis.png",
    alt: "Chromoly spaceframe assembly inside the DJS Helios workshop",
  },
  {
    src: "/gallery/proof-3.jpeg",
    alt: "Solar car pit lane inspection before track endurance trials",
  },
  {
    src: "/hall-of-fame/timeline/2018.png",
    alt: "DJS Helios championship solar car on the competition grid",
  },
];

export default function Home() {
  const featuredCars = EDITIONS.slice(0, 4);

  return (
    <div className="w-full flex flex-col">
      {/* 1. CENTERED HERO WITH RACE/CAR VIDEO BACKGROUND */}
      <Hero />

      {/* 2. ABOUT US + SIDE PHOTOS + VIEW FULL STORY */}
      <section
        id="about-us"
        className="w-full py-24 lg:py-28 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 text-left"
          >
            <span className="section-eyebrow text-[#FBBF24] block mb-3">
              About Us
            </span>
            <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Mumbai&apos;s student pioneers of solar electric racing.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-slate-300">
              Founded in {SITE_META.founded} at {SITE_META.college}, DJS Helios
              became the first student committee in {SITE_META.city} to design,
              manufacture, and race a solar-powered electric vehicle from a
              clean sheet.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-slate-300">
              From sweeping overall titles in 2018 to national Cost and Design
              podiums in Coimbatore, every bolt, circuit board, and solar cell
              string is built in our campus workshop by undergraduates.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/60 bg-[#F59E0B]/10 hover:bg-[#F59E0B] px-6 py-3 text-[14px] font-bold text-[#FBBF24] hover:text-[#06090F] transition-colors"
              >
                View Full Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Nicely Fitted 4-Photo Side Collage */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0C121E]">
                <Image
                  src={ABOUT_COLLAGE[0].src}
                  alt={ABOUT_COLLAGE[0].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#0C121E]">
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
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#0C121E]">
                <Image
                  src={ABOUT_COLLAGE[2].src}
                  alt={ABOUT_COLLAGE[2].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0C121E]">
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

      {/* 3. OUR CARS — VERTICAL CARDS SIDE BY SIDE + VIEW ALL PAST CARS */}
      <section className="w-full py-24 lg:py-28 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <div className="text-left max-w-2xl mb-12">
            <span className="section-eyebrow text-[#34D399] block mb-3">
              Our Cars
            </span>
            <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Solar editions built to compete season after season.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredCars.map((car, idx) => (
              <motion.article
                key={car.edition}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="group rounded-2xl overflow-hidden bg-[#0C121E] border border-white/10 hover:border-[#F59E0B]/50 transition-colors flex flex-col"
              >
                {/* Vertical / Portrait Car Stack Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#06090F]">
                  <Image
                    src={car.photo}
                    alt={car.photoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C121E] via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#06090F]/85 border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24]">
                    {car.seasonTag}
                  </span>
                </div>

                <div className="p-5 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[22px] font-bold text-white">
                      {car.edition}
                    </h3>
                    <p className="mt-1 text-[13px] font-semibold text-[#34D399]">
                      {car.competition}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-slate-300">
                      {car.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex justify-center sm:justify-start">
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-bold text-[#06090F] transition-colors"
            >
              View All Past Cars
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. OUR VISION & FUTURE (SEVC 2027 BOX) */}
      <section className="w-full py-24 lg:py-28 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-3xl bg-[#0C121E] border border-[#F59E0B]/30 p-8 sm:p-12 lg:p-14 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F59E0B]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#10B981]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/35 bg-[#10B981]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34D399] mb-4">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  {VISION_2027.eyebrow}
                </div>

                <h2 className="display-xl text-[clamp(1.9rem,3.4vw,2.85rem)] text-white">
                  {VISION_2027.headline}
                </h2>

                <p className="mt-4 text-[16px] leading-[1.75] text-slate-300">
                  {VISION_2027.summary}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#06090F] border border-white/10 px-4 py-3 text-[13px] font-semibold text-[#FBBF24]">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Target Campaign: {VISION_2027.targetEvent}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                {VISION_2027.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-[#06090F]/80 border border-white/10 p-5 text-left"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FBBF24]">
                      Focus 0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-[18px] font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-300">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 5. ANIMATED COUNT-UP NUMBERS BELOW VISION */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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

      {/* 6. OUR ACHIEVEMENTS — ANIMATED YEAR CARDS + VIEW ALL ACHIEVEMENTS */}
      <section className="w-full py-24 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <div className="text-left max-w-2xl mb-12">
            <span className="section-eyebrow text-[#FBBF24] block mb-3">
              Our Achievements
            </span>
            <h2 className="display-xl text-[clamp(2rem,3.8vw,3.1rem)] text-white">
              Milestones earned across India&apos;s solar racing circuits.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EDITIONS.map((item, idx) => (
              <motion.article
                key={item.edition}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="rounded-2xl overflow-hidden bg-[#0C121E] border border-white/10 hover:border-[#F59E0B]/50 transition-colors flex flex-col shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06090F]">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#06090F]/85 border border-white/15 px-3 py-1 font-display text-[12px] font-bold text-[#FBBF24]">
                    {item.edition}
                  </span>
                </div>

                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      {item.competition}
                    </p>
                    <h3 className="mt-2 font-display text-[19px] font-bold text-[#34D399] inline-flex items-start gap-2">
                      <Award
                        className="h-5 w-5 shrink-0 mt-0.5 text-[#FBBF24]"
                        aria-hidden="true"
                      />
                      <span>{item.highlight}</span>
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-slate-300">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 flex justify-center sm:justify-start">
            <Link
              href="/legacy-achievements"
              className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/60 bg-[#F59E0B]/10 hover:bg-[#F59E0B] px-7 py-3.5 text-[14px] font-bold text-[#FBBF24] hover:text-[#06090F] transition-colors"
            >
              View All Achievements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
