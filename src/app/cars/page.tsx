"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, VISION_2027 } from "@/data/helios";

export default function CarsPage() {
  const [latestEdition, ...archiveEditions] = EDITIONS;

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Vehicle Archive"
        title="Every DJS Helios solar electric edition, 2017 to 2026."
        description="Each season's vehicle is engineered to meet national competition regulations—from our debut prototype in 2017 through our Rank 5 campaign at SEVC 2026."
      />

      {/* Featured Latest Edition */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/15">
            <Image
              src={latestEdition.photo}
              alt={latestEdition.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 bg-[#FACC15] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
              {latestEdition.seasonTag}
            </span>
          </div>

          <div className="lg:col-span-5 text-left">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              Most Recent Campaign
            </span>
            <h2 className="font-display text-[34px] font-bold text-white leading-tight">
              {latestEdition.edition}
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[#FACC15]">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              {latestEdition.highlight}
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-zinc-300">
              {latestEdition.summary}
            </p>
            <ul className="mt-6 space-y-2 border-t border-white/15 pt-5">
              {latestEdition.highlights.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-[14px] text-zinc-300"
                >
                  <Check
                    className="h-4 w-4 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Chronological Archive Grid */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="text-left mb-14">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              Historical Editions
            </span>
            <h2 className="display-xl text-[clamp(1.9rem,3.6vw,2.8rem)] text-white">
              Previous competition vehicles.
            </h2>
          </div>

          <div className="divide-y divide-white/15 border-t border-white/15">
            {archiveEditions.map((item) => (
              <article
                key={item.edition}
                className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-3 text-left">
                  <span className="section-eyebrow text-[#FACC15] block">
                    {item.seasonTag}
                  </span>
                  <h3 className="font-display text-[28px] font-bold text-white mt-1">
                    {item.edition}
                  </h3>
                  <p className="text-[12px] uppercase tracking-[0.1em] text-zinc-400 mt-1">
                    {item.competition}
                  </p>
                </div>

                <div className="lg:col-span-5 text-left">
                  <p className="font-semibold text-[#FACC15] text-[15px]">
                    {item.highlight}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-zinc-300">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-[13px] text-zinc-400"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-[#FACC15] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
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
        </div>
      </section>

      {/* Next Target: SEVC 2027 */}
      <section className="w-full py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-l-2 border-[#FACC15] pl-6">
          <div className="text-left max-w-2xl">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              In Active Development
            </span>
            <h2 className="font-display text-[26px] font-bold text-white">
              {VISION_2027.targetEvent}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-zinc-300">
              {VISION_2027.summary}
            </p>
          </div>
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors shrink-0 self-start lg:self-center"
          >
            Sponsor Next Build
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
