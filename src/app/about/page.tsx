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
    <div className="min-h-screen bg-[#080B11] text-[#94A3B8]">
      <SubpageHeader
        label="About DJS Helios"
        title="Eleven years of student-built solar vehicles in Mumbai."
        description="DJS Helios is the official solar-electric vehicle committee of Dwarkadas J. Sanghvi College of Engineering. Run entirely by students, we design, manufacture, and race solar cars across India."
      />

      {/* Origin & Vision */}
      <section className="w-full border-b border-[#1A2436] bg-[#0C111B]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-10 text-left">
            <div>
              <span className="label-caps text-[#E0A838] block mb-3">
                Origin
              </span>
              <h2 className="font-display text-[30px] font-bold text-[#F5F7FA]">
                How it started
              </h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#94A3B8]">
                Founded in 2015, DJS Helios became the first student team in Mumbai to design and fabricate a solar-electric race car from scratch. Entering our debut national event at ESVC 2017, we completed every dynamic round out of 137 teams and brought home the Go Green Award. One season later, we won overall national titles at both ESVC and IASC.
              </p>
            </div>

            <div className="pt-8 border-t border-[#1A2436]">
              <span className="label-caps text-[#E0A838] block mb-3">
                Vision &amp; Aim
              </span>
              <h2 className="font-display text-[30px] font-bold text-[#F5F7FA]">
                Why we build
              </h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#94A3B8]">
                Our aim is to bridge classroom engineering with real-world sustainable transport—demonstrating efficient solar propulsion while shaping hands-on mechanical, electrical, and systems engineers at DJSCE.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-[3px] overflow-hidden bg-[#101724]">
              <Image
                src="/gallery/proof-1.jpeg"
                alt="DJS Helios team and solar car"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={80}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles (Hairline editorial grid, no heavy boxes) */}
      <section className="w-full bg-[#080B11]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36">
          <span className="label-caps text-[#E0A838] block mb-4 text-left">
            Principles
          </span>
          <h2 className="font-display text-[clamp(30px,3.8vw,46px)] font-bold text-[#F5F7FA] mb-14 text-left">
            What guides every build.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 border-t border-[#1A2436] pt-12">
            {principles.map((p, idx) => (
              <div key={p.title} className="text-left">
                <span className="text-[12px] text-[#64748B] font-medium">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[22px] font-bold text-[#F5F7FA]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.7] text-[#94A3B8]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-12 border-t border-[#1A2436] flex flex-wrap items-center gap-4">
            <Link
              href="/partners"
              className="px-7 py-3.5 rounded-[4px] bg-[#E0A838] hover:bg-[#EBB952] text-[#080B11] font-medium text-[14px] transition-colors"
            >
              Partner with us →
            </Link>
            <Link
              href="/team"
              className="px-7 py-3.5 rounded-[4px] border border-[#1A2436] hover:border-[#94A3B8] text-[#F5F7FA] font-medium text-[14px] transition-colors"
            >
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
