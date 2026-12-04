"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, ArrowLeft, ArrowRight, Check } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import CountUpStat from "../components/CountUpStat";
import {
  COUNT_UP_STATS,
  EDITIONS,
  PRESS_CLIPPINGS,
  type CompetitionEdition,
} from "@/data/helios";
import { GALLERY_ITEMS, type GalleryYearKey } from "@/data/gallery";

const EASE = [0.22, 1, 0.36, 1] as const;

const EDITION_YEAR_KEY: Record<string, Exclude<GalleryYearKey, "all">> = {
  "2025–26 Edition": "2025-26-and-2026-27",
  "2024–25 Edition": "2024-25",
  "2022–23 Edition": "2022-23",
  "2019–20 Edition": "2019-20",
  "2018–19 Edition": "2018-19",
  "2017–18 Edition": "2017-18",
  "2016–17 Edition": "2016-17",
};

function SeasonAchievementRow({
  item,
  idx,
}: {
  item: CompetitionEdition;
  idx: number;
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const yearKey = EDITION_YEAR_KEY[item.edition];

  const photos = [
    { src: item.photo, alt: item.photoAlt },
    ...GALLERY_ITEMS.filter(
      (g) => g.yearKey === yearKey && g.type === "image" && g.src !== item.photo
    ).map((g) => ({
      src: g.src,
      alt: `${g.title} — ${g.caption}`,
    })),
  ];

  const activePhoto = photos[imgIdx] ?? photos[0];
  const hasMultiple = photos.length > 1;

  const prevPhoto = () =>
    setImgIdx((prev) => (prev - 1 + photos.length) % photos.length);
  const nextPhoto = () =>
    setImgIdx((prev) => (prev + 1) % photos.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.2), ease: EASE }}
      className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div className="lg:col-span-6 text-left space-y-4">
        <div>
          <span className="font-display text-[34px] sm:text-[40px] font-bold text-[#F2B84B] leading-none block">
            {item.edition}
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 mt-2 block">
            {item.competition}
          </span>
        </div>

        <p className="inline-flex items-start gap-2 text-[19px] font-bold text-white leading-snug">
          <Award className="h-5 w-5 shrink-0 text-[#F2B84B] mt-0.5" aria-hidden="true" />
          <span>{item.highlight}</span>
        </p>

        <p className="text-[15px] leading-[1.75] text-zinc-300">
          {item.summary}
        </p>

        <ul className="space-y-2 border-t border-white/10 pt-4">
          {item.highlights.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[14px] text-zinc-300"
            >
              <Check className="h-4 w-4 shrink-0 text-[#F2B84B] mt-0.5" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-6">
        <div className="relative aspect-[4/5] sm:aspect-[4/3] min-h-[340px] sm:min-h-[400px] overflow-hidden bg-zinc-950 border border-white/15">
          <Image
            src={activePhoto.src}
            alt={activePhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-opacity duration-300"
          />

          {hasMultiple && (
            <>
              <div className="absolute top-3 right-3 bg-black/85 border border-white/20 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2B84B]">
                {imgIdx + 1} / {photos.length}
              </div>

              <div className="absolute inset-x-0 bottom-3 px-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 bg-black/75 px-2.5 py-1.5 border border-white/15">
                  {photos.map((p, dotIdx) => (
                    <button
                      key={`${item.edition}-dot-${dotIdx}`}
                      type="button"
                      onClick={() => setImgIdx(dotIdx)}
                      aria-label={`View photo ${dotIdx + 1} of ${item.edition}`}
                      className={`h-1.5 transition-all cursor-pointer ${
                        dotIdx === imgIdx
                          ? "w-6 bg-[#F2B84B]"
                          : "w-2 bg-white/35 hover:bg-white/65"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label={`Previous photo for ${item.edition}`}
                    className="btn-chamfer-sm flex h-9 w-9 items-center justify-center bg-black/85 hover:bg-[#F2B84B] text-white hover:text-black transition-colors cursor-pointer"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.28)" }}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label={`Next photo for ${item.edition}`}
                    className="btn-chamfer-sm flex h-9 w-9 items-center justify-center bg-[#F2B84B] hover:bg-[#DFA232] text-black transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}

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

      {/* Open Count-Up Milestones */}
      <section className="w-full border-b border-white/15 py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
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

      {/* Season-by-Season Record (Tall Multi-Photo Galleries per Season) */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 divide-y divide-white/15">
          {EDITIONS.map((item, idx) => (
            <SeasonAchievementRow key={item.edition} item={item} idx={idx} />
          ))}
        </div>
      </section>

      {/* Trophy & Inspection Documentation */}
      <section className="w-full border-b border-white/15 py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="text-left">
              <span className="section-eyebrow text-[#F2B84B] block mb-2">
                Trophies &amp; Scrutineering
              </span>
              <h2 className="font-display uppercase text-[30px] font-bold text-white">
                Proof from the paddock
              </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-colors shrink-0 self-start sm:self-end"
            >
              Open Complete Gallery
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AWARD_PHOTOS.map((photo) => (
              <figure key={photo.src} className="text-left">
                <div className="relative aspect-[3/4] bg-zinc-950 overflow-hidden border border-white/10">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3 text-[14px] font-semibold text-white">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Press & Media Highlights */}
      <section className="w-full py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <span className="section-eyebrow text-[#F2B84B] block mb-2 text-left">
            Media Recognition
          </span>
          <h2 className="font-display uppercase text-[30px] font-bold text-white mb-10 text-left">
            Press coverage across seasons
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRESS_CLIPPINGS.map((clip) => (
              <figure key={clip.image} className="text-left flex flex-col">
                <div className="relative aspect-[3/4] bg-zinc-950 overflow-hidden border border-white/10">
                  <Image
                    src={clip.image}
                    alt={clip.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F2B84B] block">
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
