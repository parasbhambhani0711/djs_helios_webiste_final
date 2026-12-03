"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Award } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { CURRENT_SQUAD, PAST_COHORTS, SITE_META } from "@/data/helios";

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
        description={`Guided by ${SITE_META.facultyAdvisor.name} at ${SITE_META.college}, ${SITE_META.city}.`}
      />

      <section
        aria-label="Team cohort switcher"
        className="w-full border-b border-white/10 bg-[#0C121E]/95 backdrop-blur-md sticky top-20 z-30"
      >
        <div
          role="tablist"
          aria-label="Team roster views"
          className="max-w-[1200px] mx-auto px-5 sm:px-7 flex items-center gap-8"
        >
          <button
            type="button"
            role="tab"
            id="tab-current"
            aria-selected={activeTab === "current"}
            aria-controls="panel-current"
            onClick={() => setActiveTab("current")}
            className={`py-4 text-[13px] font-semibold uppercase tracking-[0.12em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "current"
                ? "border-[#FBBF24] text-[#FBBF24]"
                : "border-transparent text-slate-400 hover:text-white"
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
            className={`py-4 text-[13px] font-semibold uppercase tracking-[0.12em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "past"
                ? "border-[#FBBF24] text-[#FBBF24]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            Past Cohorts (2022–2025)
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
          <div className="max-w-[1200px] mx-auto px-5 sm:px-7 space-y-14">
            <div className="rounded-2xl bg-[#0C121E] border border-[#F59E0B]/30 p-8 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="section-eyebrow text-[#FBBF24]">
                  {SITE_META.facultyAdvisor.role}
                </span>
                <h2 className="mt-1.5 font-display text-[28px] font-bold text-white">
                  {SITE_META.facultyAdvisor.name}
                </h2>
                <p className="mt-1 text-[15px] text-slate-300">
                  {SITE_META.facultyAdvisor.department}
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[#34D399]">
                Faculty Mentor &amp; Institutional Advisor
              </span>
            </div>

            <div>
              <h2 className="display-xl text-[32px] text-white mb-8 text-left">
                Current Leadership &amp; Members
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CURRENT_SQUAD.map((member) => (
                  <article
                    key={member.name}
                    className="rounded-2xl bg-[#0C121E] border border-white/10 p-7 text-left flex flex-col justify-between"
                  >
                    <div>
                      <div
                        aria-hidden="true"
                        className="mb-6 aspect-[4/3] rounded-xl bg-[#06090F] border border-white/10 flex flex-col items-center justify-center"
                      >
                        <div className="h-20 w-20 rounded-full bg-[#0C121E] border-2 border-[#FBBF24] flex items-center justify-center font-display text-[26px] font-bold text-[#FBBF24]">
                          {member.initials}
                        </div>
                        <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                          {member.role}
                        </span>
                      </div>

                      <span className="section-eyebrow text-[#FBBF24] block">
                        {member.role}
                      </span>
                      <h3 className="mt-1 font-display text-[22px] font-bold text-white">
                        {member.name}
                      </h3>
                      <p className="text-[14px] font-medium text-[#34D399] mt-0.5">
                        {member.division}
                      </p>
                    </div>

                    <p className="mt-4 pt-4 border-t border-white/10 text-[14px] leading-[1.6] text-slate-300">
                      {member.focus}
                    </p>
                  </article>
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
          <div className="max-w-[1200px] mx-auto px-5 sm:px-7 divide-y divide-white/10">
            {PAST_COHORTS.map((cohort) => (
              <article
                key={cohort.season}
                className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0C121E] border border-white/15 shadow-lg">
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
                  <span className="section-eyebrow text-[#FBBF24] block mb-2">
                    {cohort.season}
                  </span>
                  <h3 className="font-display text-[26px] font-bold text-white leading-snug inline-flex items-start gap-2">
                    <Award
                      className="h-5 w-5 text-[#34D399] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{cohort.achievement}</span>
                  </h3>

                  <ul className="mt-6 border-t border-white/10 divide-y divide-white/10">
                    {cohort.members.map((person) => (
                      <li
                        key={person.name}
                        className="py-3 flex flex-wrap items-center justify-between gap-2 text-[15px]"
                      >
                        <span className="font-semibold text-white">
                          {person.name}
                        </span>
                        <span className="text-slate-300 text-[14px]">
                          {person.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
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
    <Suspense fallback={<div className="min-h-screen bg-[#06090F]" />}>
      <TeamPageInner />
    </Suspense>
  );
}
