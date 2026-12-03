"use client";

import Image from "next/image";
import Link from "next/link";
import SubpageHeader from "../components/SubpageHeader";

const EDITIONS = [
  {
    edition: "2024–26 Edition",
    competition: "Bharat Solar Vehicle Challenge & Solar Electric Vehicle Championship",
    highlight: "5th of 12 Overall (Coimbatore 2024) · 3rd Cost · 4th Design",
    summary:
      "80–100 km combined solar and battery range at 50–55 km/h max speed, powered by a 4.5 kilowatt Brushless DC hub motor, 48-volt 6.96 kWh lithium iron phosphate pack, monocrystalline solar array, and Level 2 autonomous navigation.",
    focus: [
      "4.5 kW Brushless DC hub motor (~163 Nm wheel torque) & Field Oriented Control inverter",
      "Double-wishbone front / swing-arm rear suspension & 5.7 m braking distance",
      "In-house SafeBlink, STM32 battery cooling & automated hazard light circuit boards",
    ],
    photo: "/hall-of-fame/timeline/2026.jpg",
  },
  {
    edition: "2022–23 Edition",
    competition: "Electric Solar Vehicle Championship 3000",
    highlight: "8th Overall · Go Green – Future Award",
    summary:
      "Marked our post-pandemic return to national competition—competing with upgraded solar encapsulation, 4th place in Design Report prelims, and 6th in the Innovation Round.",
    focus: [
      "8th overall at Electric Solar Vehicle Championship 3000",
      "4th in Design Report prelims & 6th in Innovation",
      "Awarded the Go Green – Future Award",
    ],
    photo: "/hall-of-fame/timeline/2024&2025.jpg",
  },
  {
    edition: "2019 Edition",
    competition: "Electric Solar Vehicle Championship 2019",
    highlight: "7th of 120 Teams · 1st in Business Plan & Cost",
    summary:
      "Entered as defending champions against a 120-team national grid, focusing on lightweight structural iteration and rapid acceleration.",
    focus: [
      "1st place in Business Plan & Cost Report",
      "2nd place in Acceleration & Pre-virtuals",
      "7th overall out of 120 participating teams",
    ],
    photo: "/hall-of-fame/timeline/2019.jpg",
  },
  {
    edition: "2018 Edition",
    competition: "Electric Solar Vehicle Championship & Indo-Asian Solar Challenge",
    highlight: "Champions of Asia · All India Rank 1 Adventure Class",
    summary:
      "Our landmark championship prototype—the only student solar vehicle to hold both overall national titles in the same season.",
    focus: [
      "1st in Acceleration, Hill Climb & Business Plan",
      "1st in Endurance & Design",
      "All India Rank 1 in Adventure Class across both championships",
    ],
    photo: "/hall-of-fame/timeline/2018.png",
  },
  {
    edition: "2017 Edition",
    competition: "Electric Solar Vehicle Championship 2017",
    highlight: "22nd of 137 Teams · Go Green Award",
    summary:
      "Mumbai's first student-built solar-electric car. Engineered from a clean sheet and completed every dynamic test round in its maiden national outing.",
    focus: [
      "Won the Go Green Award on debut",
      "Runner-up in People's Choice",
      "Cleared all dynamic & endurance stages",
    ],
    photo: "/hall-of-fame/timeline/2017.jpg",
  },
];

export default function CarsPage() {
  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#191933]">
      <SubpageHeader
        label="Vehicle Editions"
        title="A decade of solar prototypes, season by season."
        description="Each edition is engineered for that year's national competition rulebook—tested on track and refined from real endurance runs."
      />

      <section className="w-full bg-[#f5f1e8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32 divide-y divide-[#191933]/10">
          {EDITIONS.map((item, idx) => (
            <div
              key={item.edition}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#fffdf8] border border-[#191933]/10 shadow-[0_18px_40px_rgba(25,25,51,0.1)]">
                  <Image
                    src={item.photo}
                    alt={`${item.edition} — ${item.competition}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    quality={82}
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-5 text-left ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[#E08A1E] block mb-3">
                  {item.competition}
                </span>
                <h2 className="font-display text-[32px] font-extrabold text-[#191933] leading-tight">
                  {item.edition}
                </h2>
                <p className="mt-1.5 text-[15px] font-semibold text-[#1f9d68]">
                  {item.highlight}
                </p>
                <p className="mt-5 text-[16px] leading-[1.75] text-[#191933]/75">
                  {item.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#191933]/10 space-y-2.5 text-[14px] text-[#191933]/75">
                  {item.focus.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="text-[#E08A1E] mt-0.5">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="pt-16 flex flex-wrap items-center justify-between gap-6">
            <p className="text-[17px] font-medium text-[#191933]">
              Want to see every podium and category ranking across these seasons?
            </p>
            <Link
              href="/legacy-achievements"
              className="rounded-full bg-[#191933] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#255794] transition-colors"
            >
              View full competition record →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
