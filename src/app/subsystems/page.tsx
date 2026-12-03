"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { DIVISIONS, SOLAR_ARCHITECTURE } from "@/data/helios";

export default function SubsystemsPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B121E]">
      <SubpageHeader
        label="Engineering Subsystems"
        title="Six engineering divisions building one solar electric car."
        description="Every DJS Helios vehicle is designed, wired, simulated, and fabricated from the ground up by six collaborative student divisions at Dwarkadas J. Sanghvi College of Engineering."
      />

      {/* Solar Energy Conversion Summary */}
      <section className="w-full bg-[#0E1624] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOLAR_ARCHITECTURE.map((item, idx) => (
            <div
              key={item.label}
              className="rounded-2xl bg-[#070B12] border border-white/10 p-6 text-left"
            >
              <span className="section-eyebrow text-[#34D399] block mb-2">
                0{idx + 1} · {item.label}
              </span>
              <h2 className="font-display text-[20px] font-bold text-white">
                {item.value}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Division Breakdown */}
      <section className="w-full bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28 divide-y divide-[#0B121E]/10">
          {DIVISIONS.map((division, idx) => (
            <article
              key={division.id}
              id={division.id}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#070B12] border border-[#0B121E]/10 shadow-md">
                  <Image
                    src={division.image}
                    alt={division.imageAlt}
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
                <span className="section-eyebrow text-[#B45309] block mb-2">
                  Division {division.number}
                </span>
                <h2 className="font-display text-[30px] sm:text-[34px] font-bold text-[#0B121E] leading-tight">
                  {division.title}
                </h2>
                <p className="mt-1.5 text-[15px] font-semibold text-[#047857]">
                  {division.subtitle}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#475569]">
                  {division.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#0B121E]/10 pt-5">
                  {division.focusAreas.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#0B121E]"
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

      {/* CTA */}
      <section className="w-full bg-white border-t border-[#0B121E]/10 py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="font-display text-[24px] font-bold text-[#0B121E]">
              See how these divisions come together on track.
            </h2>
            <p className="mt-1 text-[15px] text-[#475569]">
              Browse every competition vehicle edition from 2017 to 2026.
            </p>
          </div>
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-full bg-[#070B12] hover:bg-[#0E1624] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors shrink-0"
          >
            Explore Solar Editions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
