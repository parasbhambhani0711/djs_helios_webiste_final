"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Award } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import {
  CURRENT_JUNIORS_2026_27,
  CURRENT_SQUAD,
  PAST_COHORTS,
  SITE_META,
} from "@/data/helios";

function TeamPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab: "current" | "past" =
    searchParams.get("tab") === "past" ? "past" : "current";

  const setActiveTab = (tab: "current" | "past") => {
    router.replace(tab === "past" ? "/team?tab=past" : "/team", {
      scroll: false,
    });
  };

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Team & Past Squads"
        title="The students building DJS Helios."
        description={`${SITE_META.college}, ${SITE_META.city}.`}
      />

      <section
        aria-label="Team cohort switcher"
        className="w-full border-b border-white/15 bg-black/95 backdrop-blur-md sticky top-20 z-30"
      >
        <div
          role="tablist"
          aria-label="Team roster views"
          className="max-w-[1160px] mx-auto px-5 sm:px-7 flex items-center gap-8"
        >
          <button
            type="button"
            role="tab"
            id="tab-current"
            aria-selected={activeTab === "current"}
            aria-controls="panel-current"
            onClick={() => setActiveTab("current")}
            className={`py-4 text-[12px] font-bold uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "current"
                ? "border-[#F2B84B] text-[#F2B84B]"
                : "border-transparent text-zinc-400 hover:text-white"
            }`}
          >
            Current Squad
          </button>
          <button
            type="button"
            role="tab"
            id="tab-past"
            aria-selected={activeTab === "past"}
            aria-controls="panel-past"
            onClick={() => setActiveTab("past")}
            className={`py-4 text-[12px] font-bold uppercase tracking-[0.14em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "past"
                ? "border-[#F2B84B] text-[#F2B84B]"
                : "border-transparent text-zinc-400 hover:text-white"
            }`}
          >
            Past Cohorts (2016–2026)
          </button>
        </div>
      </section>

      {activeTab === "current" ? (
        <section
          id="panel-current"
          role="tabpanel"
          aria-labelledby="tab-current"
          className="w-full py-20 lg:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-7 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/15 pb-14">
              <div className="lg:col-span-5 text-left space-y-5">
                <div className="border-l-2 border-[#F2B84B] pl-6">
                  <span className="section-eyebrow text-[#F2B84B]">
                    {SITE_META.facultyAdvisor.role}
                  </span>
                  <h2 className="mt-1.5 font-display text-[28px] font-bold text-white">
                    {SITE_META.facultyAdvisor.name}
                  </h2>
                  <p className="mt-1 text-[15px] text-zinc-400">
                    {SITE_META.facultyAdvisor.department}
                  </p>
                </div>
                <p className="text-[14px] leading-[1.7] text-zinc-300">
                  Our interdisciplinary student squad across six engineering
                  divisions designs, fabricates, and tests together each season.
                </p>
              </div>
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/15">
                <Image
                  src="/gallery/seasons/2026-27/photo-01.jpeg"
                  alt="DJS Helios Season 2026–27 active squad outside Dwarkadas J. Sanghvi College of Engineering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="display-xl text-[32px] text-white mb-2 text-left">
                Current Season Leadership &amp; Heads (2026–27)
              </h2>
              <p className="text-[14px] text-zinc-400 mb-10 text-left">
                Active 2026–27 leadership preparing for competition at the start of 2027; prior cohorts (2022–26) are archived in Past Cohorts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {CURRENT_SQUAD.map((member, idx) => (
                  <article
                    key={member.name}
                    className="flex flex-col items-center text-center"
                  >
                    <span className="font-display text-[12px] font-bold tracking-[0.16em] text-zinc-500 mb-3">
                      0{idx + 1}
                    </span>
                    <div className="relative h-36 w-36 rounded-full overflow-hidden border-2 border-[#F2B84B]/80 bg-zinc-950 flex flex-col items-center justify-center shadow-[0_0_28px_rgba(250,204,21,0.1)]">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="144px"
                          className={`object-cover ${member.photoPosition ?? "object-top"}`}
                        />
                      ) : (
                        <span className="font-display text-[34px] font-bold text-white leading-none">
                          {member.initials}
                        </span>
                      )}
                    </div>

                    <span className="mt-5 section-eyebrow text-[#F2B84B]">
                      {member.role}
                    </span>
                    <h3 className="mt-1 font-display text-[22px] font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-[13px] font-medium text-zinc-400 mt-0.5">
                      {member.division}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-zinc-300 max-w-[34ch]">
                      {member.focus}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-white/15 pt-14">
              <span className="section-eyebrow text-[#F2B84B] block mb-2 text-left">
                2026–27 Cohort
              </span>
              <h2 className="display-xl text-[28px] text-white mb-8 text-left">
                Junior Team Members (2026–27)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {CURRENT_JUNIORS_2026_27.map((junior, idx) => (
                  <div
                    key={junior.name}
                    className="p-4 border border-white/15 bg-black/60 text-left hover:border-[#F2B84B] transition-colors"
                  >
                    <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#F2B84B] block mb-1">
                      {String(idx + 1).padStart(2, "0")} · Junior Member
                    </span>
                    <p className="font-display text-[16px] font-bold text-white">
                      {junior.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          id="panel-past"
          role="tabpanel"
          aria-labelledby="tab-past"
          className="w-full py-20 lg:py-24"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-7 divide-y divide-white/15">
            {PAST_COHORTS.map((cohort) => (
              <article
                key={cohort.season}
                className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-white/15">
                    <Image
                      src={cohort.groupPhoto}
                      alt={cohort.groupPhotoAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 text-left">
                  <span className="section-eyebrow text-[#F2B84B] block mb-2">
                    {cohort.season}
                  </span>
                  <h3 className="font-display text-[26px] font-bold text-white leading-snug inline-flex items-start gap-2">
                    <Award
                      className="h-5 w-5 text-[#F2B84B] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{cohort.achievement}</span>
                  </h3>

                  {cohort.members.length > 0 ? (
                    <ul className="mt-6 border-t border-white/15 divide-y divide-white/10">
                      {cohort.members.map((person) => (
                        <li
                          key={person.name}
                          className="py-3 flex flex-wrap items-center justify-between gap-2 text-[15px]"
                        >
                          <span className="font-semibold text-white">
                            {person.name}
                          </span>
                          <span className="text-zinc-400 text-[14px]">
                            {person.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 pt-4 border-t border-white/15 text-[14px] text-zinc-400">
                      Official season team photograph from the DJS Helios competition archive.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function TeamPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <TeamPageInner />
    </Suspense>
  );
}
