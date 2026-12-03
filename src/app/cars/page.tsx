"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { EDITIONS } from "@/data/helios";

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B121E]">
      <SubpageHeader
        label="Vehicle Editions"
        title="A decade of solar electric editions, season by season."
        description="Each edition is engineered for that competition season's technical rulebook—validated through endurance laps and static design inspections."
      />

      <section className="w-full bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28 divide-y divide-[#0B121E]/10">
          {EDITIONS.map((item, idx) => (
            <article
              key={item.edition}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#070B12] border border-[#0B121E]/10 shadow-lg">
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
                  <span className="section-eyebrow text-[#B45309]">
                    {item.seasonTag}
                  </span>
                  <span className="text-[12px] font-semibold text-[#047857]">
                    {item.competition}
                  </span>
                </div>

                <h2 className="font-display text-[32px] font-bold text-[#0B121E]">
                  {item.edition}
                </h2>
                <p className="mt-2 text-[15px] font-semibold text-[#047857]">
                  {item.highlight}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#475569]">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#0B121E]/10 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#0B121E]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#047857] shrink-0 mt-1"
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

      <section className="w-full bg-[#070B12] text-white py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="font-display text-[24px] font-bold">
              Interested in backing our next solar edition?
            </h2>
            <p className="mt-1 text-[15px] text-slate-300">
              Partner support goes directly into vehicle hardware, solar arrays, and testing.
            </p>
          </div>
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-semibold text-[#070B12] transition-colors shrink-0"
          >
            Sponsor With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
