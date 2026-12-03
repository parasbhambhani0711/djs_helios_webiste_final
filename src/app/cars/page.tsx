"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, VISION_2027 } from "@/data/helios";

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SubpageHeader
        label="Vehicle Editions"
        title="Every DJS Helios solar electric car, from 2017 to 2026."
        description="Each edition is engineered for that competition season's technical rulebook—validated through static design audits and on-track endurance runs."
      />

      {/* Upcoming SEVC 2027 Editorial Band */}
      <section className="w-full border-b border-white/15 py-14">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-l-2 border-[#FACC15] pl-6">
          <div className="text-left max-w-2xl">
            <span className="section-eyebrow text-[#FACC15] block mb-2">
              In Active Development
            </span>
            <h2 className="font-display text-[24px] font-bold text-white">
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

      {/* Complete Past to Current Lineup */}
      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 divide-y divide-white/15">
          {EDITIONS.map((item, idx) => (
            <article
              key={item.edition}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/15">
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 text-left ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="section-eyebrow text-[#FACC15]">
                    {item.seasonTag}
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                    {item.competition}
                  </span>
                </div>

                <h2 className="font-display text-[32px] font-bold text-white">
                  {item.edition}
                </h2>
                <p className="mt-2 text-[15px] font-semibold text-[#FACC15]">
                  {item.highlight}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-zinc-300">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-zinc-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#FACC15] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
