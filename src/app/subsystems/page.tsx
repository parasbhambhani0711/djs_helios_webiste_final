"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { DIVISIONS } from "@/data/helios";

export default function SubsystemsPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Engineering Subsystems"
        title="Six divisions building one solar electric vehicle."
        description="Chassis, SSB, Powertrain, Electronics, Autonomous, and Marketing & PR operate collaboratively inside Dwarkadas J. Sanghvi College of Engineering."
      />

      {/* Quick Anchor Index Strip */}
      <section
        aria-label="Division jump links"
        className="w-full border-b border-white/15 bg-black/90 backdrop-blur-md sticky top-20 z-30"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-3.5 flex flex-wrap gap-x-6 gap-y-2">
          {DIVISIONS.map((div) => (
            <a
              key={div.id}
              href={`#${div.id}`}
              className="text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-[#F2B84B] transition-colors"
            >
              <span className="text-[#F2B84B] mr-1.5">{div.number}</span>
              {div.title}
            </a>
          ))}
        </div>
      </section>

      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 divide-y divide-white/15">
          {DIVISIONS.map((division, idx) => {
            const reverse = idx % 2 === 1;
            return (
            <article
              key={division.id}
              id={division.id}
              className="py-16 first:pt-0 last:pb-0 scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className={`lg:col-span-5 text-left ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                <span className="section-eyebrow text-[#F2B84B] block mb-2">
                  Division {division.number}
                </span>
                <h2 className="font-display text-[32px] font-bold text-white leading-tight">
                  {division.title}
                </h2>
                <p className="mt-1.5 text-[14px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                  {division.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-zinc-300">
                  {division.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {division.focusAreas.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-zinc-200"
                    >
                      <Check
                        className="h-4 w-4 text-[#F2B84B] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/15">
                  <Image
                    src={division.image}
                    alt={division.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </section>

      <section className="w-full border-t border-white/15 py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="font-display text-[24px] font-bold text-white">
              See how these divisions perform on track.
            </h2>
            <p className="mt-1 text-[15px] text-zinc-300">
              Browse every competition vehicle edition from 2017 to 2026.
            </p>
          </div>
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors shrink-0"
          >
            Explore Solar Editions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
