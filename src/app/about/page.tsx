"use client";

import Image from "next/image";
import Link from "next/link";
import SubpageHeader from "../components/SubpageHeader";

export default function AboutPage() {
  const principles = [
    {
      title: "Clean solar mobility",
      desc: "Designing practical electric vehicles powered directly by solar arrays rather than fossil fuels.",
    },
    {
      title: "Built in-house by students",
      desc: "Undergraduates handle structural design, fabrication, battery packs, wiring, and track testing themselves.",
    },
    {
      title: "Iterative engineering",
      desc: "Every competition run feeds directly into the geometry, weight reduction, and reliability of the next edition.",
    },
    {
      title: "Complete engineering discipline",
      desc: "Cost analysis, design evaluation, and business viability matter just as much on competition day as lap pace.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#191933]">
      <SubpageHeader
        label="About DJS Helios"
        title="Eleven years of student-built solar vehicles in Mumbai."
        description="DJS Helios is the official solar-electric vehicle committee of Dwarkadas J. Sanghvi College of Engineering. Run entirely by students, we design, manufacture, and race solar cars across India."
      />

      <section className="w-full border-b border-[#191933]/10 bg-[#f5f1e8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-10 text-left">
            <div>
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
                Origin
              </span>
              <h2 className="font-display text-[32px] font-extrabold text-[#191933]">
                How it started
              </h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#191933]/75">
                Founded in 2015, DJS Helios became the first student team in Mumbai to design and fabricate a solar-electric race car from scratch. Entering our debut national event at Electric Solar Vehicle Championship 2017, we completed every dynamic round out of 137 teams and brought home the Go Green Award. One season later, we won overall national titles at both Electric Solar Vehicle Championship and Indo-Asian Solar Challenge.
              </p>
            </div>

            <div className="pt-8 border-t border-[#191933]/10">
              <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3">
                Vision &amp; Aim
              </span>
              <h2 className="font-display text-[32px] font-extrabold text-[#191933]">
                Why we build
              </h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#191933]/75">
                Our aim is to bridge classroom engineering with real-world sustainable transport—demonstrating efficient solar propulsion while shaping hands-on mechanical, electrical, and systems engineers at Dwarkadas J. Sanghvi College of Engineering.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#fffdf8] border border-[#191933]/10 shadow-[0_24px_60px_rgba(25,25,51,0.12)]">
              <Image
                src="/gallery/proof-1.jpeg"
                alt="DJS Helios team and solar car"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={82}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#fffdf8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32">
          <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-3 text-left">
            Principles
          </span>
          <h2 className="display-xl text-[clamp(2rem,4vw,3rem)] text-[#191933] mb-12 text-left">
            What guides every build.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p, idx) => (
              <div
                key={p.title}
                className="p-8 rounded-2xl bg-[#f5f1e8] border border-[#191933]/10 text-left"
              >
                <span className="font-mono-hud text-[11px] text-[#E08A1E]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#191933]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.7] text-[#191933]/70">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[#191933]/10 flex flex-wrap items-center gap-4">
            <Link
              href="/partners"
              className="rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-7 py-3.5 text-white font-semibold text-[14px] transition-colors"
            >
              Partner with us →
            </Link>
            <Link
              href="/team"
              className="rounded-full border border-[#191933]/25 hover:border-[#191933] px-7 py-3.5 text-[#191933] font-semibold text-[14px] transition-colors"
            >
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
