"use client";

import Image from "next/image";
import SubpageHeader from "../components/SubpageHeader";

const LEGACY_SEASONS = [
  {
    year: "2024",
    event: "Bharat Solar Vehicle Challenge · Season 1 (Coimbatore)",
    headline: "5th of 12 Overall · 3rd Cost Evaluation · 4th Design Evaluation",
    summary:
      "Competed against 12 national solar vehicle teams in Coimbatore (October 2024), securing All India Rank 4 in Design Evaluation, All India Rank 3 in Cost Evaluation, and 5th place overall.",
    photo: "/hall-of-fame/timeline/2026.jpg",
  },
  {
    year: "2022–23",
    event: "Electric Solar Vehicle Championship 3000",
    headline: "8th Overall · Go Green – Future Award",
    summary:
      "Earned the Go Green – Future Award alongside 4th in Design Report prelims and 6th in the Innovation Round.",
    photo: "/hall-of-fame/timeline/2024&2025.jpg",
  },
  {
    year: "2019",
    event: "Electric Solar Vehicle Championship 2019",
    headline: "7th of 120 Teams · 1st in Business Plan & Cost Report",
    summary:
      "Returned as defending champions against 120 national squads—winning 1st in Business Plan & Cost Report and 2nd in Acceleration.",
    photo: "/hall-of-fame/timeline/2019.jpg",
  },
  {
    year: "2018",
    event: "Electric Solar Vehicle Championship & Indo-Asian Solar Challenge",
    headline: "Champions of Asia · All India Rank 1 Adventure Class",
    summary:
      "Became the only team ever to simultaneously hold both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles—winning 1st in Acceleration, Hill Climb, Business Plan, Endurance, and Design.",
    photo: "/hall-of-fame/timeline/2018.png",
  },
  {
    year: "2017",
    event: "Electric Solar Vehicle Championship 2017",
    headline: "22nd of 137 Teams · Go Green Award",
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
    <div className="min-h-screen bg-[#070B12] text-[#9BA9BE]">
      <SubpageHeader
        label="Legacy & Track Record"
        title="Every result earned on track and in front of judges."
        description="From our maiden prototype in 2017 to holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall titles simultaneously in 2018."
      />

      <section className="w-full border-b border-[#1C2A42] bg-[#070B12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 divide-y divide-[#1C2A42]">
          {LEGACY_SEASONS.map((item) => (
            <div
              key={item.year}
              className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-2 text-left">
                <span className="font-stats text-[44px] font-bold leading-none text-[#F8FAFC]">
                  {item.year}
                </span>
                <span className="block text-[13px] text-[#F5B82E] mt-1">
                  {item.event}
                </span>
              </div>

              <div className="lg:col-span-5 text-left">
                <h2 className="font-display text-[26px] font-bold text-[#F8FAFC] leading-snug">
                  {item.headline}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.75] text-[#9BA9BE]">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                  <Image
                    src={item.photo}
                    alt={`${item.year} — ${item.event}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    quality={80}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-[#0B121E]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 text-left">
          <span className="label-caps text-[#F5B82E] block mb-4">Archive</span>
          <h2 className="font-display text-[32px] font-bold text-[#F8FAFC] mb-12">
            Trophies &amp; Scrutineering Moments
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_PHOTOS.map((g) => (
              <div key={g.src} className="group">
                <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] mb-3">
                  <Image
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={78}
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <p className="text-[14px] text-[#9BA9BE]">{g.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
