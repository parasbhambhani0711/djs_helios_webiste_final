"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Check } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, VISION_2027 } from "@/data/helios";

export default function CarsPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeEdition = EDITIONS[activeIdx];
  const prevIdx = (activeIdx - 1 + EDITIONS.length) % EDITIONS.length;
  const nextIdx = (activeIdx + 1) % EDITIONS.length;

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Vehicle Archive"
        title="Every DJS Helios solar electric edition, 2017 to 2026."
        description="Each season's vehicle is engineered to meet national competition regulations—from our debut prototype in 2017 through our Rank 5 campaign at SEVC 2026."
      />

      {/* Interactive < 1 / 6 > Vehicle Stage (PDKART / Motorsport Carousel Inspired) */}
      <section
        aria-label="Interactive edition spotlight"
        className="w-full border-b border-white/15 py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="text-left">
              <span className="section-eyebrow italic text-[#FACC15] block mb-1">
                {activeEdition.seasonTag} · {activeEdition.competition}
              </span>
              <h2 className="display-xl italic uppercase text-[clamp(2rem,4vw,3.2rem)] text-white">
                {activeEdition.edition}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-end">
              <button
                type="button"
                onClick={() => setActiveIdx(prevIdx)}
                aria-label="Previous vehicle edition"
                className="btn-chamfer flex h-11 w-11 items-center justify-center border border-white/25 hover:border-[#FACC15] text-white hover:text-[#FACC15] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-[14px] font-bold tracking-[0.14em] text-[#FACC15] min-w-[54px] text-center">
                {activeIdx + 1} / {EDITIONS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(nextIdx)}
                aria-label="Next vehicle edition"
                className="btn-chamfer flex h-11 w-11 items-center justify-center border border-white/25 hover:border-[#FACC15] text-white hover:text-[#FACC15] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-zinc-950 frame-chamfer border-b-2 border-[#FACC15]">
              <Image
                src={activeEdition.photo}
                alt={activeEdition.photoAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-5 text-left">
              <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#FACC15]">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                {activeEdition.highlight}
              </p>
              <p className="mt-4 text-[16px] leading-[1.75] text-zinc-300">
                {activeEdition.summary}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {activeEdition.highlights.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-[14px] text-zinc-200"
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
        </div>
      </section>

      {/* Complete Chronological Ledger */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="text-left mb-12">
            <span className="section-eyebrow italic text-zinc-400 block mb-1">
              Complete Fleet
            </span>
            <h2 className="display-xl italic uppercase text-[clamp(1.9rem,3.6vw,2.8rem)] text-white">
              All Solar Editions (2017–2026)
            </h2>
          </div>

          <div className="divide-y divide-white/15 border-t border-white/15">
            {EDITIONS.map((item, idx) => (
              <article
                key={item.edition}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-3 text-left">
                  <span className="section-eyebrow text-[#FACC15] block">
                    0{idx + 1} · {item.seasonTag}
                  </span>
                  <h3 className="font-display italic text-[28px] font-bold text-white mt-1">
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
                </div>

                <div className="lg:col-span-4">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 slant-photo">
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
            <h2 className="font-display italic uppercase text-[26px] font-bold text-white">
              {VISION_2027.targetEvent}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-zinc-300">
              {VISION_2027.summary}
            </p>
          </div>
          <Link
            href="/partners"
            className="btn-chamfer inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors shrink-0 self-start lg:self-center"
          >
            Sponsor Next Build
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
