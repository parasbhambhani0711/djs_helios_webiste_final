"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS, VISION_2027 } from "@/data/helios";

export default function CarsPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Vehicle Editions"
        title="Every DJS Helios solar electric car, from 2017 to 2026."
        description="Each edition is engineered for that competition season's technical rulebook—validated through static design audits and on-track endurance runs."
      />

      {/* Upcoming SEVC 2027 Banner */}
      <section className="w-full border-b border-white/10 py-14">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7">
          <div className="rounded-2xl bg-[#0C121E] border border-[#F59E0B]/35 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="text-left max-w-2xl">
              <span className="inline-flex items-center gap-2 section-eyebrow text-[#34D399] mb-2">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                In Development
              </span>
              <h2 className="font-display text-[24px] font-bold text-white">
                {VISION_2027.targetEvent}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                {VISION_2027.summary}
              </p>
            </div>
            <Link
              href="/partners"
              className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-6 py-3.5 text-[14px] font-bold text-[#06090F] transition-colors shrink-0"
            >
              Sponsor Next Build
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Complete Past to Current Lineup */}
      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 divide-y divide-white/10">
          {EDITIONS.map((item, idx) => (
            <article
              key={item.edition}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0C121E] border border-white/15 shadow-lg">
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
                  <span className="section-eyebrow text-[#FBBF24]">
                    {item.seasonTag}
                  </span>
                  <span className="text-[12px] font-semibold text-[#34D399]">
                    {item.competition}
                  </span>
                </div>

                <h2 className="font-display text-[32px] font-bold text-white">
                  {item.edition}
                </h2>
                <p className="mt-2 text-[15px] font-semibold text-[#34D399]">
                  {item.highlight}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-slate-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#34D399] shrink-0 mt-1"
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
