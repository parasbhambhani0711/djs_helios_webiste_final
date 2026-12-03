"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META, STORY_CHAPTERS, VISION_2027 } from "@/data/helios";

const PRINCIPLES = [
  {
    title: "Clean solar mobility",
    desc: "Designing vehicles propelled by onboard solar arrays and electric powertrains rather than fossil fuels.",
  },
  {
    title: "Fabricated by undergraduates",
    desc: "Students handle chassis welding, suspension kinematics, wiring looms, battery integration, and track testing.",
  },
  {
    title: "Competition-validated iteration",
    desc: "Endurance runs and scrutineering inspections directly drive weight reduction and reliability improvements.",
  },
  {
    title: "Engineering plus execution",
    desc: "Cost discipline, safety compliance, and technical defense carry equal weight alongside dynamic track pace.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Our Story"
        title="Eleven years of student-built solar electric vehicles."
        description={`Founded in ${SITE_META.founded} at ${SITE_META.college}, ${SITE_META.city}, DJS Helios designs, manufactures, and races clean solar electric cars across national competitions.`}
      />

      {/* Chronological Chapters with Sticky Era Markers */}
      <section className="w-full border-b border-white/15">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-20 lg:py-28 space-y-24">
          {STORY_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.era}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-white/15 pt-12 first:border-t-0 first:pt-0"
            >
              <div className="lg:col-span-4 lg:sticky lg:top-28 text-left">
                <div className="flex items-center gap-2.5 font-display text-[13px] font-bold tracking-[0.14em] mb-3">
                  <span className="text-[#FACC15]">0{idx + 1}</span>
                  <span className="h-px w-10 bg-white/25 relative overflow-hidden">
                    <span
                      className="absolute inset-y-0 left-0 bg-[#FACC15]"
                      style={{ width: `${((idx + 1) / STORY_CHAPTERS.length) * 100}%` }}
                    />
                  </span>
                  <span className="text-zinc-500">0{STORY_CHAPTERS.length}</span>
                </div>
                <span className="section-eyebrow text-[#FACC15] block mb-2">
                  {chapter.era}
                </span>
                <h2 className="font-display italic uppercase text-[28px] sm:text-[32px] font-bold text-white leading-tight">
                  {chapter.title}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6 text-left">
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-950 border-b border-white/15">
                  <Image
                    src={chapter.photo}
                    alt={chapter.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[16px] leading-[1.85] text-zinc-300 max-w-[66ch]">
                  {chapter.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Workshop Film + Active SEVC 2027 Direction */}
      <section className="w-full border-b border-white/15 py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 bg-zinc-950 border border-white/15">
            <div className="relative aspect-[16/9] overflow-hidden bg-black">
              <video
                src="/gallery/workshop.mp4"
                poster="/archive/workshop-welding-2.jpg"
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
              Workshop &amp; SEVC 2027 Roadmap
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

      {/* Core Engineering Approach */}
      <section className="w-full py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 text-left">
              <span className="section-eyebrow text-[#FACC15] block mb-2">
                Principles
              </span>
              <h2 className="display-xl text-[clamp(1.9rem,3.4vw,2.6rem)] text-white">
                How every vehicle takes shape.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-t border-white/15">
              {PRINCIPLES.map((p, idx) => (
                <div
                  key={p.title}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 text-left"
                >
                  <span className="sm:col-span-2 section-eyebrow text-[#FACC15]">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-[20px] font-bold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.7] text-zinc-400">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
