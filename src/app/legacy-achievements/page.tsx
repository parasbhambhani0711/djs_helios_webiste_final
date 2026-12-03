"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, KEY_HIGHLIGHTS, PRESS_CLIPPINGS } from "@/data/helios";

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
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B121E]">
      <SubpageHeader
        label="Results & Heritage"
        title="Every result earned on track and in front of judges."
        description="From completing every dynamic round on national debut in 2017 to holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles simultaneously in 2018."
      />

      {/* Highlights Band */}
      <section className="w-full bg-[#0E1624] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KEY_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#070B12] border border-white/10 p-6 text-left"
            >
              <div className="font-display text-[38px] font-bold text-[#FBBF24] leading-none">
                {stat.value}
              </div>
              <p className="mt-3 text-[14px] leading-[1.6] text-slate-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Season-by-Season Record */}
      <section className="w-full border-b border-[#0B121E]/10 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28 divide-y divide-[#0B121E]/10">
          {EDITIONS.map((item) => (
            <article
              key={item.edition}
              className="py-14 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-3 text-left">
                <span className="font-display text-[34px] font-bold text-[#0B121E] leading-none block">
                  {item.edition}
                </span>
                <span className="text-[13px] font-semibold text-[#B45309] mt-2 block">
                  {item.competition}
                </span>
              </div>

              <div className="lg:col-span-5 text-left">
                <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#047857]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.highlight}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#475569]">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#070B12] border border-[#0B121E]/10">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Trophy & Inspection Documentation */}
      <section className="w-full bg-white border-b border-[#0B121E]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="text-left">
              <span className="section-eyebrow text-[#B45309] block mb-2">
                Trophies &amp; Scrutineering
              </span>
              <h2 className="font-display text-[30px] font-bold text-[#0B121E]">
                Proof from the paddock
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#B45309] hover:underline"
            >
              Open Complete Year-Wise Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AWARD_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="rounded-2xl overflow-hidden bg-[#F7F6F2] border border-[#0B121E]/10 text-left"
              >
                <div className="relative aspect-[4/3] bg-[#070B12]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-[14px] font-semibold text-[#0B121E]">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Media Highlights */}
      <section className="w-full bg-[#F7F6F2] py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7">
          <span className="section-eyebrow text-[#047857] block mb-2 text-left">
            Media Recognition
          </span>
          <h2 className="font-display text-[30px] font-bold text-[#0B121E] mb-10 text-left">
            Press coverage across seasons
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRESS_CLIPPINGS.map((clip) => (
              <figure
                key={clip.image}
                className="rounded-2xl overflow-hidden bg-white border border-[#0B121E]/10 text-left flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#070B12]">
                  <Image
                    src={clip.image}
                    alt={clip.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B45309] block">
                    {clip.year} · {clip.outlet}
                  </span>
                  <p className="mt-1 text-[13px] font-semibold text-[#0B121E] leading-snug">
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
