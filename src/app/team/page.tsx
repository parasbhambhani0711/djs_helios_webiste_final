"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import SubpageHeader from "../components/SubpageHeader";

const SOLO_PORTRAITS = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=480&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80",
];

const CURRENT_SQUAD = [
  {
    name: "Ved Singh",
    role: "Team Captain",
    division: "Leadership & Mechanical Engineering",
    photo: SOLO_PORTRAITS[0],
  },
  {
    name: "Kavyal Vegad",
    role: "Vice Captain",
    division: "Leadership & Operations",
    photo: SOLO_PORTRAITS[1],
  },
  {
    name: "Siya Rozani",
    role: "Electronics Head",
    division: "Electronics, Solar & Artificial Intelligence",
    photo: SOLO_PORTRAITS[2],
  },
  {
    name: "Sameeksha Khadpe",
    role: "Mechanical Head",
    division: "Mechanical Engineering & Chassis",
    photo: SOLO_PORTRAITS[3],
  },
  {
    name: "Person X",
    role: "Team Manager",
    division: "Management, Sponsorships & Logistics",
    photo: SOLO_PORTRAITS[4],
  },
  {
    name: "Shubham Bhise",
    role: "Team Member",
    division: "Mechanical Engineering",
    photo: SOLO_PORTRAITS[5],
  },
];

const PAST_COHORTS = [
  {
    season: "Academic Year 2024–2025",
    achievement: "Bharat Solar Vehicle Challenge · 5th Overall (3rd Cost, 4th Design)",
    groupPhoto: "/gallery/proof-1.jpeg",
    members: [
      { name: "Rupesh Bag", detail: "Mechanical Engineering · 4th Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 4th Year" },
      { name: "Mayank Gupta", detail: "Mechanical Engineering · 4th Year" },
      { name: "Pradyun More", detail: "Mechanical Engineering · 4th Year" },
      { name: "Jay Jethva", detail: "Mechanical Engineering · 4th Year" },
      { name: "Nehal Govekar", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Kartik Panchal", detail: "Electronics & Telecommunication · 3rd Year" },
    ],
  },
  {
    season: "Academic Year 2023–2024",
    achievement: "Vehicle Design & Fabrication Cohort",
    groupPhoto: "/hall-of-fame/timeline/2019.jpg",
    members: [
      { name: "Yash Sharma", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Rishab Panchal", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 3rd Year" },
      { name: "Virti Shah", detail: "Information Technology · 3rd Year" },
      { name: "Riya Parekh", detail: "Computer Science (ICB) · 3rd Year" },
      { name: "Manav Sanghvi", detail: "Mechanical Engineering · 2nd Year" },
      { name: "Chitresh Purohit", detail: "Mechanical Engineering · 3rd Year" },
    ],
  },
  {
    season: "Academic Year 2022–2023",
    achievement: "Electric Solar Vehicle Championship 3000 · 8th Overall & Go Green Future Award",
    groupPhoto: "/hall-of-fame/timeline/2018.png",
    members: [
      { name: "Hitharth Gandhi", detail: "Mechanical Engineering · 4th Year" },
      { name: "Chinmay Dalal", detail: "Mechanical Engineering · 4th Year" },
      { name: "Rugved Mahulkar", detail: "Mechanical Engineering · 4th Year" },
      { name: "Nipun Menon", detail: "Electronics & Telecommunication · 3rd Year" },
      { name: "Riya Parekh", detail: "Computer Science (ICB) · 2nd Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 2nd Year" },
      { name: "Virti Shah", detail: "Information Technology · 2nd Year" },
      { name: "Yash Sharma", detail: "Mechanical Engineering · 2nd Year" },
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
        label="Team & Past Squads"
        title="The students building DJS Helios."
        description="Led under Faculty Advisor Dr. Bronin Cyriac at Dwarkadas J. Sanghvi College of Engineering, Mumbai."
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
            Current Team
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
            Past Squads (2022–2025)
          </button>
        </div>
      </section>

      {activeTab === "current" ? (
        <section className="w-full bg-[#070B12]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 space-y-16">
            <div className="p-7 rounded-[6px] bg-[#101929] border border-[#1C2A42] text-left">
              <span className="label-caps text-[#24C98D]">Faculty Advisor</span>
              <h2 className="mt-2 font-display text-[26px] font-bold text-[#F8FAFC]">
                Dr. Bronin Cyriac
              </h2>
              <p className="mt-1 text-[15px] text-[#9BA9BE]">
                Department of Mechanical Engineering · Dwarkadas J. Sanghvi College of Engineering
              </p>
            </div>

            <div>
              <h2 className="font-display text-[32px] font-bold text-[#F8FAFC] mb-10 text-left">
                Current Team
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {CURRENT_SQUAD.map((member) => (
                  <div key={member.name} className="text-left group">
                    <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-[#101929] border border-[#1C2A42] mb-4">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        quality={82}
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <span className="label-caps text-[#24C98D] block">
                      {member.role}
                    </span>
                    <h3 className="mt-1 text-[20px] font-bold text-[#F8FAFC]">
                      {member.name}
                    </h3>
                    <p className="text-[14px] text-[#9BA9BE] mt-0.5">
                      {member.division}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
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
                      quality={82}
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
                          {person.detail}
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
