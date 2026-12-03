"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import CountUpStat from "../components/CountUpStat";
import { COUNT_UP_STATS, EDITIONS, PRESS_CLIPPINGS } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;

const AWARD_PHOTOS = [
  {
    src: "/gallery/trophy-1.jpeg",
    title: "2018 Overall Championship Trophy",
    alt: "DJS Helios 2018 overall national solar championship trophy",
  },
  {
    src: "/gallery/trophy-2.jpeg",
    title: "Endurance & Acceleration Trophies",
    alt: "Collection of DJS Helios national podium trophies",
  },
  {
    src: "/gallery/cleared-sticker.jpeg",
    title: "Technical Scrutineering Clearance",
    alt: "Technical inspection clearance sticker mounted on chassis",
  },
  {
    src: "/gallery/proof-3.jpeg",
    title: "Pit Lane Preparation",
    alt: "Students preparing solar electric vehicle in pit lane",
  },
];

export default function LegacyAchievementsPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Results & Heritage"
        title="Every achievement earned on track and in front of judges."
        description="From completing every dynamic round on national debut in 2017 to holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles simultaneously in 2018."
      />

      {/* Count-Up Milestones */}
      <section className="w-full border-b border-white/10 py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
      </section>

      {/* Season-by-Season Record */}
      <section className="w-full border-b border-white/10 py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 divide-y divide-white/10">
          {EDITIONS.map((item, idx) => (
            <motion.article
              key={item.edition}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
              className="py-14 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-3 text-left">
                <span className="font-display text-[32px] font-bold text-[#FBBF24] leading-none block">
                  {item.edition}
                </span>
                <span className="text-[13px] font-semibold text-slate-300 mt-2 block">
                  {item.competition}
                </span>
              </div>

              <div className="lg:col-span-5 text-left">
                <p className="inline-flex items-center gap-2 text-[16px] font-bold text-[#34D399]">
                  <Award className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                  {item.highlight}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-slate-300">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0C121E] border border-white/15">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Trophy & Inspection Documentation */}
      <section className="w-full border-b border-white/10 py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="text-left">
              <span className="section-eyebrow text-[#FBBF24] block mb-2">
                Trophies &amp; Scrutineering
              </span>
              <h2 className="font-display text-[30px] font-bold text-white">
                Proof from the paddock
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#FBBF24] hover:underline"
            >
              Open Complete Year-Wise Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AWARD_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="rounded-2xl overflow-hidden bg-[#0C121E] border border-white/10 text-left"
              >
                <div className="relative aspect-[4/3] bg-[#06090F]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-[14px] font-semibold text-white">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Media Highlights */}
      <section className="w-full py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <span className="section-eyebrow text-[#34D399] block mb-2 text-left">
            Media Recognition
          </span>
          <h2 className="font-display text-[30px] font-bold text-white mb-10 text-left">
            Press coverage across seasons
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRESS_CLIPPINGS.map((clip) => (
              <figure
                key={clip.image}
                className="rounded-2xl overflow-hidden bg-[#0C121E] border border-white/10 text-left flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#06090F]">
                  <Image
                    src={clip.image}
                    alt={clip.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24] block">
                    {clip.year} · {clip.outlet}
                  </span>
                  <p className="mt-1 text-[13px] font-semibold text-white leading-snug">
                    {clip.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
