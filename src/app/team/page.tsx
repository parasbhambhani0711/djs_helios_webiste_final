"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import SubpageHeader from "../components/SubpageHeader";

const CORE_2025_26 = [
  { name: "Nehal Govekar", role: "Team Captain", division: "Mechanical · 4th Year MECH" },
  { name: "Kartik Panchal", role: "Vice Captain", division: "Automation · 4th Year EXTC" },
  { name: "Manav Makwana", role: "Electronics Head", division: "Automation · 4th Year MECH" },
  { name: "Kaustubh Hire", role: "Mechanical & Design", division: "Marketing & Creatives · 3rd Year MECH" },
];

const SQUAD_2025_26 = [
  { name: "Nehal Govekar", branch: "MECH", year: "4th Year", role: "Team Captain" },
  { name: "Kartik Panchal", branch: "EXTC", year: "4th Year", role: "Vice Captain" },
  { name: "Manav Makwana", branch: "MECH", year: "4th Year", role: "Electronics Head" },
  { name: "Kaushtubh Hire", branch: "MECH", year: "3rd Year", role: "Mechanical & Marketing" },
  { name: "Dhriti Ruparelia", branch: "COMPS", year: "3rd Year", role: "Team Member" },
  { name: "Sameeksha Khadpe", branch: "MECH", year: "2nd Year", role: "Team Member" },
  { name: "Shubham Bhise", branch: "MECH", year: "2nd Year", role: "Team Member" },
  { name: "Siya Rozani", branch: "AIDS", year: "2nd Year", role: "Team Member" },
  { name: "Palak Soni", branch: "AIDS", year: "2nd Year", role: "Team Member" },
  { name: "Ved Singh", branch: "MECH", year: "2nd Year", role: "Team Member" },
  { name: "Janvi Shah", branch: "AIDS", year: "2nd Year", role: "Team Member" },
];

const PAST_COHORTS = [
  {
    season: "AY 2024–25",
    achievement: "Helios 2.5 Campaign · SEVC & BSVC Preparation",
    groupPhoto: "/hall-of-fame/timeline/2024&2025.jpg",
    members: [
      { name: "Rupesh Bag", branch: "MECH · 4th Year" },
      { name: "Manjiri Kale", branch: "EXTC · 4th Year" },
      { name: "Mayank Gupta", branch: "MECH · 4th Year" },
      { name: "Pradyun More", branch: "MECH · 4th Year" },
      { name: "Jay Jethva", branch: "MECH · 4th Year" },
      { name: "Nehal Govekar", branch: "MECH · 3rd Year" },
      { name: "Kartik Panchal", branch: "EXTC · 3rd Year" },
    ],
  },
  {
    season: "AY 2023–24",
    achievement: "Design & Fabrication Cohort",
    groupPhoto: "/hall-of-fame/timeline/2019.jpg",
    members: [
      { name: "Yash Sharma", branch: "MECH · 3rd Year" },
      { name: "Rishab Panchal", branch: "MECH · 3rd Year" },
      { name: "Manjiri Kale", branch: "EXTC · 3rd Year" },
      { name: "Virti Shah", branch: "IT · 3rd Year" },
      { name: "Riya Parekh", branch: "ICB · 3rd Year" },
      { name: "Manav Sanghvi", branch: "MECH · 2nd Year" },
      { name: "Chitresh Purohit", branch: "MECH · 3rd Year" },
    ],
  },
  {
    season: "AY 2022–23",
    achievement: "5th Overall at BSVC · 8th at ESVC 3000 · Go Green Future Award",
    groupPhoto: "/hall-of-fame/timeline/2018.png",
    members: [
      { name: "Hitharth Gandhi", branch: "MECH · 4th Year" },
      { name: "Chinmay Dalal", branch: "MECH · 4th Year" },
      { name: "Rugved Mahulkar", branch: "MECH · 4th Year" },
      { name: "Nipun Menon", branch: "EXTC · 3rd Year" },
      { name: "Riya Parekh", branch: "CSE(ICB) · 2nd Year" },
      { name: "Manjiri Kale", branch: "EXTC · 2nd Year" },
      { name: "Virti Shah", branch: "IT · 2nd Year" },
      { name: "Yash Sharma", branch: "MECH · 2nd Year" },
    ],
  },
];

function TeamPageInner() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"current" | "past">(
    searchParams.get("tab") === "past" ? "past" : "current"
  );

  useEffect(() => {
    setActiveTab(searchParams.get("tab") === "past" ? "past" : "current");
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#070B12] text-[#9BA9BE]">
      <SubpageHeader
        label="Team & Official Rosters"
        title="The students building DJS Helios."
        description="Official AY 2025–26 squad and verified past cohorts (AY 2022–23 through 2024–25) under SAE Chairperson Dr. K. N. Vijaykumar and Faculty Advisor Prof. Bronin Cyriac."
      />

      <section className="w-full border-b border-[#1C2A42] bg-[#070B12]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 flex items-center gap-10">
          <button
            type="button"
            onClick={() => setActiveTab("current")}
            className={`py-5 text-[14px] font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === "current"
                ? "border-[#F5B82E] text-[#F8FAFC]"
                : "border-transparent text-[#64748B] hover:text-[#F8FAFC]"
            }`}
          >
            AY 2025–26 Squad (Current)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("past")}
            className={`py-5 text-[14px] font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === "past"
                ? "border-[#F5B82E] text-[#F8FAFC]"
                : "border-transparent text-[#64748B] hover:text-[#F8FAFC]"
            }`}
          >
            Past Cohorts (2022–25)
          </button>
        </div>
      </section>

      {activeTab === "current" ? (
        <>
          <section className="w-full border-b border-[#1C2A42] bg-[#070B12]">
            <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 space-y-16">
              <div>
                <span className="label-caps text-[#24C98D] block mb-3">
                  Helios 26 · Core Leadership
                </span>
                <h2 className="font-display text-[32px] font-bold text-[#F8FAFC] mb-8">
                  Team Core
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {CORE_2025_26.map((m) => (
                    <div
                      key={m.name}
                      className="p-6 rounded-[6px] bg-[#101929] border border-[#1C2A42] text-left"
                    >
                      <span className="label-caps text-[#F5B82E] block mb-2">
                        {m.role}
                      </span>
                      <h3 className="text-[20px] font-bold text-[#F8FAFC]">
                        {m.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#9BA9BE]">
                        {m.division}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-[30px] font-bold text-[#F8FAFC] mb-6">
                  Full Official Roster (AY 2025–26)
                </h2>
                <div className="overflow-x-auto border-y border-[#1C2A42]">
                  <table className="w-full text-left border-collapse text-[15px]">
                    <thead>
                      <tr className="border-b border-[#1C2A42] text-[12px] uppercase tracking-[0.14em] text-[#64748B]">
                        <th className="py-4 pr-6">Name</th>
                        <th className="py-4 px-6">Branch</th>
                        <th className="py-4 px-6">Academic Year</th>
                        <th className="py-4 pl-6">Position</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1C2A42]">
                      {SQUAD_2025_26.map((row) => (
                        <tr key={row.name}>
                          <td className="py-4 pr-6 font-medium text-[#F8FAFC]">
                            {row.name}
                          </td>
                          <td className="py-4 px-6">{row.branch}</td>
                          <td className="py-4 px-6">{row.year}</td>
                          <td className="py-4 pl-6 text-[#24C98D]">{row.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#0B121E]">
            <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 text-left">
              <span className="label-caps text-[#F5B82E] block mb-3">
                Squad Photograph
              </span>
              <h2 className="font-display text-[32px] font-bold text-[#F8FAFC] mb-8">
                Seniors &amp; Juniors Together
              </h2>
              <div className="relative aspect-[16/9] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                <Image
                  src="/gallery/proof-1.jpeg"
                  alt="DJS Helios full student squad"
                  fill
                  sizes="100vw"
                  quality={82}
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="w-full bg-[#070B12]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 divide-y divide-[#1C2A42]">
            {PAST_COHORTS.map((cohort) => (
              <div
                key={cohort.season}
                className="py-20 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42]">
                    <Image
                      src={cohort.groupPhoto}
                      alt={cohort.season}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      quality={80}
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 text-left">
                  <span className="label-caps text-[#F5B82E] block mb-2">
                    {cohort.season}
                  </span>
                  <h3 className="font-display text-[26px] font-bold text-[#F8FAFC] leading-snug">
                    {cohort.achievement}
                  </h3>

                  <div className="mt-8 border-t border-[#1C2A42] divide-y divide-[#1C2A42]">
                    {cohort.members.map((person) => (
                      <div
                        key={person.name}
                        className="py-3 flex items-center justify-between gap-4 text-[15px]"
                      >
                        <span className="font-medium text-[#F8FAFC]">
                          {person.name}
                        </span>
                        <span className="text-[#64748B] text-[14px]">
                          {person.branch}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function TeamPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070B12]" />}>
      <TeamPageInner />
    </Suspense>
  );
}
