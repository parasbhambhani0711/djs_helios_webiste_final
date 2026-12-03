"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META, STORY_CHAPTERS, VISION_2027 } from "@/data/helios";

const PRINCIPLES = [
  {
    title: "Clean solar mobility",
    desc: "Designing practical electric vehicles powered directly by onboard monocrystalline solar arrays and lithium battery storage rather than fossil fuels.",
  },
  {
    title: "Built in-house by students",
    desc: "Undergraduates handle structural design, chromoly fabrication, battery modules, embedded electronics, and endurance testing themselves.",
  },
  {
    title: "Iterative engineering",
    desc: "Every national competition run feeds directly into frame geometry, aerodynamic efficiency, mass reduction, and electrical reliability.",
  },
  {
    title: "Complete engineering discipline",
    desc: "Cost analysis, safety scrutineering, design validation, and business viability count just as heavily as on-track lap pace.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SubpageHeader
        label="Our Complete Story"
        title="How DJS Helios started, and what we are building today."
        description={`Founded in ${SITE_META.founded} at ${SITE_META.college}, ${SITE_META.city}, DJS Helios is Mumbai's student-run solar electric vehicle team—engineering clean zero-emission race cars for national endurance circuits.`}
      />

      {/* Chronological Chapters with Photos */}
      <section className="w-full border-b border-white/15">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-20 lg:py-24 divide-y divide-white/15">
          {STORY_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.era}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/15">
                  <Image
                    src={chapter.photo}
                    alt={chapter.photoAlt}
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
                <span className="section-eyebrow text-[#FACC15] block mb-2">
                  {chapter.era}
                </span>
                <h2 className="font-display text-[30px] sm:text-[34px] font-bold text-white leading-tight">
                  {chapter.title}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-zinc-300">
                  {chapter.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Workshop Video & SEVC 2027 Current Focus */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 bg-zinc-950 border border-white/15">
            <div className="relative aspect-[16/9] overflow-hidden bg-black">
              <video
                src="/gallery/workshop.mp4"
                poster="/departments/chassis.png"
                controls
                muted
                playsInline
                aria-label="Inside the DJS Helios workshop fabrication facility"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 text-left space-y-5">
            <span className="section-eyebrow text-[#FACC15] block">
              Active Now · Road to 2027
            </span>
            <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-white leading-snug">
              {VISION_2027.headline}
            </h2>
            <p className="text-[15px] leading-[1.75] text-zinc-300">
              {VISION_2027.summary}
            </p>
            <div className="pt-2">
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors"
              >
                Explore All Car Editions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <span className="section-eyebrow text-[#FACC15] block mb-2 text-left">
            Engineering Principles
          </span>
          <h2 className="display-xl text-[clamp(1.9rem,3.6vw,2.8rem)] text-white mb-12 text-left">
            What guides every vehicle build.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 border-t border-white/15 pt-10">
            {PRINCIPLES.map((p, idx) => (
              <div
                key={p.title}
                className="border-l-2 border-[#FACC15] pl-6 text-left"
              >
                <span className="section-eyebrow text-[#FACC15]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-zinc-300">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
