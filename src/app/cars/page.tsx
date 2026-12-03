"use client";

import Image from "next/image";
import Link from "next/link";
import SubpageHeader from "../components/SubpageHeader";

interface VehicleEdition {
  edition: string;
  competition: string;
  highlight: string;
  summary: string;
  focus: string[];
  photo: string;
}

const EDITIONS: VehicleEdition[] = [
  {
    edition: "2026 Edition",
    competition: "SEVC 2026 · Team ID 26011 (BEV)",
    highlight: "5th Overall Nationally",
    summary:
      "80–100 km combined solar + battery range at 50–55 km/h max speed, powered by a 4.5 kW peak BLDC hub motor, 48V 6.96 kWh LiFePO4 pack, 197.12W monocrystalline solar array with MPPT, and SAE Level 2 autonomous navigation.",
    focus: [
      "4.5 kW BLDC hub motor (~163 Nm wheel torque) & FOC motor controller",
      "Double-wishbone front / swing-arm rear suspension & 5.7 m braking distance",
      "In-house SafeBlink, STM32 battery cooling & automated hazard light PCBs",
    ],
    photo: "/hall-of-fame/timeline/2026.jpg",
  },
  {
    edition: "2022–23 Edition",
    competition: "ESVC 3000 & BSVC",
    highlight: "5th Overall at BSVC · Go Green Future Award",
    summary:
      "Marked our post-pandemic return to national competition—competing across two major championships with upgraded solar encapsulation and braking reliability.",
    focus: [
      "5th overall at BSVC (3rd in Cost, 4th in Design)",
      "8th overall at ESVC 3000",
      "Awarded the Go Green – Future Award",
    ],
    photo: "/hall-of-fame/timeline/2024&2025.jpg",
  },
  {
    edition: "2019 Edition",
    competition: "ESVC 2019",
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
    competition: "ESVC 2018 & IASC 2018",
    highlight: "Overall Champions at Both ESVC & IASC",
    summary:
      "Our landmark championship prototype—becoming the only student solar vehicle to capture both the ESVC and IASC overall crowns in the same season.",
    focus: [
      "1st in Acceleration, Hill Climb & Business Plan at ESVC",
      "1st in Endurance & Design at IASC",
      "AIR 1 in Adventure Class across both championships",
    ],
    photo: "/hall-of-fame/timeline/2018.png",
  },
  {
    edition: "2017 Edition",
    competition: "ESVC 2017",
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
    <div className="min-h-screen bg-[#080B11] text-[#94A3B8]">
      <SubpageHeader
        label="Vehicle Editions"
        title="A decade of solar prototypes, season by season."
        description="Rather than static showpieces, each edition is engineered for that year's national competition rulebook—tested on track and refined from real endurance runs."
      />

      <section className="w-full bg-[#080B11]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 divide-y divide-[#1A2436]">
          {EDITIONS.map((item, idx) => (
            <div
              key={item.edition}
              className="py-20 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] rounded-[3px] overflow-hidden bg-[#101724]">
                  <Image
                    src={item.photo}
                    alt={`${item.edition} — ${item.competition}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    quality={80}
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-5 text-left ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="label-caps text-[#E0A838] block mb-3">
                  {item.competition}
                </span>
                <h2 className="font-display text-[34px] font-bold text-[#F5F7FA] leading-tight">
                  {item.edition}
                </h2>
                <p className="mt-1.5 text-[15px] font-medium text-[#F5F7FA]/85">
                  {item.highlight}
                </p>
                <p className="mt-5 text-[16px] leading-[1.75] text-[#94A3B8]">
                  {item.summary}
                </p>

                <ul className="mt-6 pt-6 border-t border-[#1A2436] space-y-2.5 text-[14px] text-[#94A3B8]">
                  {item.focus.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="text-[#E0A838] mt-0.5">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="pt-20 flex flex-wrap items-center justify-between gap-6">
            <p className="text-[17px] text-[#F5F7FA]">
              Want to see every podium and category ranking across these seasons?
            </p>
            <Link href="/legacy-achievements" className="link-underline">
              View full competition record →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
