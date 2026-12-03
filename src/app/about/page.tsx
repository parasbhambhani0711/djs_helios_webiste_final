"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { SITE_META, SOLAR_ARCHITECTURE } from "@/data/helios";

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
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B121E]">
      <SubpageHeader
        label="About DJS Helios"
        title="Eleven years of student-built solar electric vehicles in Mumbai."
        description={`DJS Helios is the official solar electric vehicle committee of ${SITE_META.college}. Run entirely by students, we design, manufacture, and race solar cars across India.`}
      />

      <section className="w-full border-b border-[#0B121E]/10 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-10 text-left">
            <div>
              <span className="section-eyebrow text-[#B45309] block mb-2">
                Origin
              </span>
              <h2 className="font-display text-[32px] font-bold text-[#0B121E]">
                How DJS Helios started
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#475569]">
                Founded in {SITE_META.founded}, DJS Helios became the first
                student team in {SITE_META.city} to design and fabricate a solar
                electric race car from scratch. Entering our debut national event
                at the Electric Solar Vehicle Championship 2017, we completed
                every dynamic round out of 137 teams and earned the Go Green
                Award. One season later, we won overall national titles at both
                the Electric Solar Vehicle Championship and the Indo-Asian Solar
                Challenge.
              </p>
            </div>

            <div className="pt-8 border-t border-[#0B121E]/10">
              <span className="section-eyebrow text-[#047857] block mb-2">
                Vision &amp; Aim
              </span>
              <h2 className="font-display text-[32px] font-bold text-[#0B121E]">
                Why we build solar cars
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#475569]">
                Our aim is to bridge classroom theory with clean, zero-emission
                transport—demonstrating reliable solar electric mobility while
                training practical mechanical, electrical, software, and
                operations engineers inside {SITE_META.college}.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#070B12] border border-[#0B121E]/10 shadow-lg">
              <Image
                src="/gallery/proof-1.jpeg"
                alt="DJS Helios student engineers beside their solar electric vehicle"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl bg-[#0E1624] text-white p-6 border border-white/10">
              <span className="section-eyebrow text-[#FBBF24] block mb-2">
                Workshop Film
              </span>
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#070B12]">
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
          </div>
        </div>
      </section>

      <section className="w-full bg-white border-b border-[#0B121E]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-20 lg:py-28">
          <span className="section-eyebrow text-[#B45309] block mb-2 text-left">
            Engineering Principles
          </span>
          <h2 className="display-xl text-[clamp(1.9rem,3.6vw,2.8rem)] text-[#0B121E] mb-12 text-left">
            What guides every vehicle build.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {PRINCIPLES.map((p, idx) => (
              <div
                key={p.title}
                className="p-8 rounded-2xl bg-[#F7F6F2] border border-[#0B121E]/10 text-left"
              >
                <span className="section-eyebrow text-[#047857]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#0B121E]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#475569]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 border-t border-[#0B121E]/10">
            {SOLAR_ARCHITECTURE.map((item) => (
              <div key={item.label} className="text-left">
                <span className="section-eyebrow text-[#B45309] block">
                  {item.label}
                </span>
                <p className="font-display text-[19px] font-bold text-[#0B121E] mt-1">
                  {item.value}
                </p>
                <p className="text-[14px] text-[#475569] mt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#070B12] text-white py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="font-display text-[24px] font-bold">
              Explore the six divisions behind each prototype.
            </h2>
            <p className="mt-1 text-[15px] text-slate-300">
              Mechanical, Suspension, Powertrain, Electronics &amp; Solar, Automation, and Marketing.
            </p>
          </div>
          <Link
            href="/subsystems"
            className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-semibold text-[#070B12] transition-colors shrink-0"
          >
            View Subsystems
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
