"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import {
  CURRENT_JUNIORS_2026_27,
  CURRENT_SQUAD,
  PAST_COHORTS,
  SITE_META,
} from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

function stripMiddleName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 2) return parts.join(" ");
  return `${parts[0]} ${parts[parts.length - 1]}`;
}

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

  const orderedJuniors = CURRENT_JUNIORS_2026_27.map((junior) => ({
    ...junior,
    displayName: stripMiddleName(junior.name),
  })).sort((a, b) =>
    a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
  );

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <SubpageHeader
        label="The Team"
        title="The students building DJS Helios."
        description={`${SITE_META.college}, ${SITE_META.city}.`}
        backHref="/#team"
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
          <div className="max-w-[1160px] mx-auto px-5 sm:px-7 space-y-20">
            {/* Faculty Advisor & Squad Photo */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.65, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/15 pb-14"
            >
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
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/15">
                <Image
                  src="/gallery/seasons/2026-27/photo-01.jpeg"
                  alt="DJS Helios Season 2026–27 active squad outside Dwarkadas J. Sanghvi College of Engineering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Leads & Heads (Balanced 3 × 2 Centered Layout) */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="text-left mb-12"
              >
                <span className="section-eyebrow text-[#F2B84B] block mb-1.5">
                  2026–27 Season
                </span>
                <h2 className="display-xl text-[30px] sm:text-[34px] text-white mb-2">
                  Leads &amp; Heads
                </h2>
                <p className="text-[14.5px] text-zinc-400 max-w-2xl">
                  Running the 2026–27 build toward early 2027 competition.
                  Earlier squads (2022–26) are archived under Past Cohorts.
                </p>
              </motion.div>

              <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                {CURRENT_SQUAD.map((member, idx) => (
                  <motion.article
                    key={member.name}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: EASE,
                    }}
                    className="group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/70 flex flex-col justify-between transition-colors duration-300"
                  >
                    {/* Top Solid Gold Accent Bar */}
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full bg-[#F2B84B]/75 group-hover:bg-[#F2B84B] transition-colors duration-300"
                    />

                    {/* Card Body */}
                    <div className="px-6 pt-6 pb-7 flex flex-col items-center text-center flex-1">
                      {/* Clean Index + Hairline Header */}
                      <div className="w-full flex items-center gap-3 mb-5">
                        <span className="font-display text-[12px] font-bold tracking-[0.16em] text-[#F2B84B] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px flex-1 bg-white/12 group-hover:bg-[#F2B84B]/30 transition-colors"
                        />
                      </div>

                      {/* Precision Double-Ring Portrait Frame */}
                      <div className="p-1.5 rounded-full border border-white/15 group-hover:border-[#F2B84B]/60 transition-colors duration-300">
                        <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full overflow-hidden border-2 border-[#F2B84B]/85 group-hover:border-[#F2B84B] bg-black flex items-center justify-center transition-colors duration-300">
                          {member.photo ? (
                            <Image
                              src={member.photo}
                              alt={member.name}
                              fill
                              sizes="144px"
                              className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                                member.photoPosition ?? "object-top"
                              }`}
                            />
                          ) : (
                            <span className="font-display text-[32px] font-bold text-white leading-none">
                              {member.initials}
                            </span>
                          )}
                        </div>
                      </div>

                      <span className="mt-5 section-eyebrow text-[#F2B84B]">
                        {member.role}
                      </span>
                      <h3 className="mt-1 font-display text-[22px] font-bold text-white tracking-tight">
                        {member.name}
                      </h3>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Junior Crew (Balanced 3 × 3 Alphabetical Grid) */}
            <div className="border-t border-white/15 pt-16">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="mb-10 text-left"
              >
                <span className="section-eyebrow text-[#F2B84B] block mb-1.5">
                  2026–27 Squad
                </span>
                <h2 className="display-xl text-[30px] sm:text-[34px] text-white">
                  Junior Crew
                </h2>
                <p className="mt-1.5 text-[14.5px] text-zinc-400">
                  Hands on the build, testing, and trackside prep this season.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {orderedJuniors.map((junior, idx) => {
                  const isOddLastOnSm =
                    orderedJuniors.length % 2 === 1 &&
                    idx === orderedJuniors.length - 1;

                  return (
                    <motion.article
                      key={junior.name}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: (idx % 3) * 0.06,
                        ease: EASE,
                      }}
                      className={`group bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/70 flex flex-col justify-between text-left transition-colors duration-300 ${
                        isOddLastOnSm ? "sm:col-span-2 md:col-span-1" : ""
                      }`}
                    >
                      {/* Top Gold Accent Bar Matching Leads Cards */}
                      <div
                        aria-hidden="true"
                        className="h-[2px] w-full bg-[#F2B84B]/65 group-hover:bg-[#F2B84B] transition-colors duration-300"
                      />

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center gap-3 mb-5">
                          <span className="font-display text-[11.5px] font-bold tracking-[0.16em] text-[#F2B84B] tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-white/12 group-hover:bg-[#F2B84B]/30 transition-colors"
                          />
                          <span className="font-display text-[10.5px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                            2026–27
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-display text-[19px] font-bold text-white leading-snug tracking-tight group-hover:text-[#F2B84B] transition-colors">
                            {junior.displayName}
                          </h3>
                          <p className="mt-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                            Junior Member
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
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
              <motion.article
                key={cohort.season}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/15">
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
                      Official season team photograph from the DJS Helios
                      competition archive.
                    </p>
                  )}
                </div>
              </motion.article>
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