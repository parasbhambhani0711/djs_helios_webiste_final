"use client";

import Image from "next/image";
import SubpageHeader from "../components/SubpageHeader";

const LEGACY_SEASONS = [
  {
    year: "2026",
    event: "SEVC 2026",
    headline: "5th Overall Nationally",
    summary:
      "Cleared virtual design evaluation, technical scrutineering, and business plan presentation to finish 5th overall.",
    photo: "/hall-of-fame/timeline/2026.jpg",
  },
  {
    year: "2022–23",
    event: "ESVC 3000 & BSVC",
    headline: "5th Overall at BSVC · 8th at ESVC 3000",
    summary:
      "Earned the Go Green – Future Award at ESVC 3000 (4th Design Report, 6th Innovation) alongside 3rd in Cost Evaluation and 4th in Design at BSVC.",
    photo: "/hall-of-fame/timeline/2024&2025.jpg",
  },
  {
    year: "2019",
    event: "ESVC 2019",
    headline: "7th of 120 · 1st in Business Plan & Cost",
    summary:
      "Returned as defending champions against 120 national squads—winning 1st in Business Plan & Cost and 2nd in Acceleration and Pre-virtuals.",
    photo: "/hall-of-fame/timeline/2019.jpg",
  },
  {
    year: "2018",
    event: "ESVC 2018 & IASC 2018",
    headline: "Dual Overall National Champions",
    summary:
      "Captured both the ESVC and IASC overall titles in the same year—taking 1st in Acceleration, Hill Climb, Business Plan & Cost (ESVC) and 1st in Endurance & Design (IASC).",
    photo: "/hall-of-fame/timeline/2018.png",
  },
  {
    year: "2017",
    event: "ESVC 2017",
    headline: "22nd of 137 · Go Green Award",
    summary:
      "Completed all dynamic rounds in our debut national solar championship and won the Go Green Award plus People's Choice runner-up.",
    photo: "/hall-of-fame/timeline/2017.jpg",
  },
];

const GALLERY_PHOTOS = [
  { src: "/gallery/trophy-1.jpeg", caption: "2018 Overall Championship Trophy" },
  { src: "/gallery/trophy-2.jpeg", caption: "Endurance & Overall Podium Trophies" },
  { src: "/gallery/cleared-sticker.jpeg", caption: "Technical Scrutineering Clearance" },
  { src: "/gallery/proof-3.jpeg", caption: "Pit Lane Preparation" },
];

export default function LegacyAchievementsPage() {
  return (
    <div className="min-h-screen bg-[#080B11] text-[#94A3B8]">
      <SubpageHeader
        label="Legacy & Track Record"
        title="Every result earned on track and in front of judges."
        description="From our maiden prototype in 2017 to holding both the ESVC and IASC overall titles simultaneously in 2018, here is our complete national competition record."
      />

      {/* Visual Legacy Timeline with Edition Photos */}
      <section className="w-full border-b border-[#1A2436] bg-[#080B11]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 divide-y divide-[#1A2436]">
          {LEGACY_SEASONS.map((item) => (
            <div
              key={item.year}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-2 text-left">
                <span className="font-stats text-[44px] font-bold leading-none text-[#F5F7FA]">
                  {item.year}
                </span>
                <span className="block text-[13px] text-[#E0A838] mt-1">
                  {item.event}
                </span>
              </div>

              <div className="lg:col-span-5 text-left">
                <h2 className="font-display text-[26px] font-bold text-[#F5F7FA] leading-snug">
                  {item.headline}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.75] text-[#94A3B8]">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] rounded-[3px] overflow-hidden bg-[#101724]">
                  <Image
                    src={item.photo}
                    alt={`${item.year} — ${item.event}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    quality={78}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trophy & Track Archive */}
      <section className="w-full bg-[#0C111B]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 text-left">
          <span className="label-caps text-[#E0A838] block mb-4">Archive</span>
          <h2 className="font-display text-[32px] font-bold text-[#F5F7FA] mb-12">
            Trophies &amp; Scrutineering Moments
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_PHOTOS.map((g) => (
              <div key={g.src} className="group">
                <div className="relative aspect-[4/3] rounded-[3px] overflow-hidden bg-[#101724] mb-3">
                  <Image
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={75}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <p className="text-[14px] text-[#94A3B8]">{g.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
