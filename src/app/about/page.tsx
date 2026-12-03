"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META, STORY_CHAPTERS, VISION_2027 } from "@/data/helios";

const CHAPTER_SUBTITLES = [
  "Before anyone in Mumbai had raced a student solar car, a small group in Vile Parle decided to weld the first frame themselves.",
  "Two national championships in a single calendar year proved clean-sheet student engineering could dominate the endurance grid.",
  "Returning after the pandemic meant rebuilding the workshops, refining reliability in Coimbatore, and returning stronger in 2025.",
  "Today, our sixth generation carries eleven years of institutional memory forward toward SEVC 2027.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="The DJS Helios Story"
        title="Eleven years of building Mumbai's solar race cars by hand."
        description={`Founded in ${SITE_META.founded} at ${SITE_META.college}, ${SITE_META.city}, DJS Helios is an undergraduate engineering committee turning sunlight into endurance racing hardware.`}
      />

      {/* Editorial Opening Manifesto */}
      <section className="w-full border-b border-white/15 py-16 lg:py-20">
        <div className="max-w-[920px] mx-auto px-5 sm:px-7 text-left">
          <span className="section-eyebrow text-[#F2B84B] block mb-3">
            Prologue · Est. 2015
          </span>
          <blockquote className="font-display italic text-[clamp(1.6rem,3.4vw,2.6rem)] font-bold leading-[1.22] text-white border-l-2 border-[#F2B84B] pl-6">
            &ldquo;No purchased rolling chassis, no shortcuts—every chromoly weld,
            battery busbar, and solar array is conceptualized, machined, and tested
            between college lectures.&rdquo;
          </blockquote>
          <p className="mt-6 text-[16px] leading-[1.85] text-zinc-300 max-w-[68ch]">
            What began in {SITE_META.founded} with a single question—whether
            undergraduates in {SITE_META.city} could build a solar-powered
            competition car from scratch—has grown into a multi-year legacy across
            ESVC, IASC, BSVC, and SEVC.
          </p>
        </div>
      </section>

      {/* Long-Form Alternating Editorial Chapters */}
      <section className="w-full border-b border-white/15">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-16 lg:py-24 divide-y divide-white/15">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={chapter.era}
                className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 text-left space-y-4 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3 font-display text-[13px] font-bold tracking-[0.14em]">
                    <span className="text-[#F2B84B]">Chapter 0{idx + 1}</span>
                    <span className="h-px w-8 bg-white/25" aria-hidden="true" />
                    <span className="text-zinc-400">{chapter.era}</span>
                  </div>

                  <h2 className="display-xl italic uppercase text-[clamp(1.8rem,3vw,2.5rem)] text-white leading-[1.06]">
                    {chapter.title}
                  </h2>

                  <p className="text-[15px] font-medium text-[#F2B84B]/90 leading-relaxed">
                    {CHAPTER_SUBTITLES[idx]}
                  </p>

                  <p className="text-[15px] leading-[1.85] text-zinc-300">
                    {chapter.body}
                  </p>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <figure>
                    <div className="relative aspect-[16/10] sm:min-h-[360px] overflow-hidden bg-zinc-950 border border-white/15">
                      <Image
                        src={chapter.photo}
                        alt={chapter.photoAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[12px] tracking-[0.04em] text-zinc-500 text-left">
                      {chapter.photoAlt}
                    </figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Epilogue: Inside the Workshop & Road to SEVC 2027 */}
      <section className="w-full py-20 lg:py-24">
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
            <span className="section-eyebrow text-[#F2B84B] block">
              Next Chapter · SEVC 2027
            </span>
            <h2 className="display-xl italic uppercase text-[28px] sm:text-[32px] font-bold text-white leading-tight">
              {VISION_2027.headline}
            </h2>
            <p className="text-[15px] leading-[1.8] text-zinc-300">
              {VISION_2027.summary}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href="/cars"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2B84B] hover:text-white border-b border-[#F2B84B]/80 hover:border-white pb-1 transition-colors"
              >
                Explore All Car Editions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/team"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-[#F2B84B] border-b border-white/25 hover:border-[#F2B84B] pb-1 transition-colors"
              >
                Meet the Current Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
