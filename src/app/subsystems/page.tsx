"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { DIVISIONS } from "@/data/helios";

export default function SubsystemsPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Engineering Subsystems"
        title="Six engineering divisions building one solar electric car."
        description="Every DJS Helios vehicle is designed, wired, simulated, and fabricated from the ground up by six collaborative student divisions at Dwarkadas J. Sanghvi College of Engineering."
      />

      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 divide-y divide-white/10">
          {DIVISIONS.map((division, idx) => (
            <article
              key={division.id}
              id={division.id}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0C121E] border border-white/15 shadow-lg">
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
                <span className="section-eyebrow text-[#FBBF24] block mb-2">
                  Division {division.number}
                </span>
                <h2 className="font-display text-[30px] sm:text-[34px] font-bold text-white leading-tight">
                  {division.title}
                </h2>
                <p className="mt-1.5 text-[15px] font-semibold text-[#34D399]">
                  {division.subtitle}
                </p>
                <p className="mt-4 text-[16px] leading-[1.75] text-slate-300">
                  {division.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {division.focusAreas.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-slate-200"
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

      <section className="w-full border-t border-white/10 py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="font-display text-[24px] font-bold text-white">
              See how these divisions come together on track.
            </h2>
            <p className="mt-1 text-[15px] text-slate-300">
              Browse every competition vehicle edition from 2017 to 2026.
            </p>
          </div>
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-bold text-[#06090F] transition-colors shrink-0"
          >
            Explore Solar Editions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
