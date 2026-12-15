"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import {
  CURRENT_JUNIORS_2026_27,
  CURRENT_SQUAD,
  PAST_COHORTS,
  SITE_META,
} from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

const SQUAD_LINKEDIN: Record<string, string> = {
  "Ved Singh": "https://www.linkedin.com/in/ved-singh-341117371/",
  "Kavyal Vegad": "https://www.linkedin.com/in/kavyal-vegad-923520301/",
  "Bhavya Ramani": "https://www.linkedin.com/in/bhavya-ramani-2ab234331/",
  "Siya Rozani": "https://www.linkedin.com/in/siya-rozani-9889592a1/",
  "Sameeksha Khadpe": "https://www.linkedin.com/in/sameeksha-khadpe-2a7576370/",
  "Shubham Bhise": "https://www.linkedin.com/in/shubhambhise17/",
};

const SQUAD_LINKEDIN_BY_INDEX = [
  "https://www.linkedin.com/in/ved-singh-341117371/",
  "https://www.linkedin.com/in/kavyal-vegad-923520301/",
  "https://www.linkedin.com/in/bhavya-ramani-2ab234331/",
  "https://www.linkedin.com/in/siya-rozani-9889592a1/",
  "https://www.linkedin.com/in/sameeksha-khadpe-2a7576370/",
  "https://www.linkedin.com/in/shubhambhise17/",
];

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

  // Move 10th member (Paras Bhambhani) to 7th position and shift 7th, 8th, 9th right
  const orderedJuniors = (() => {
    const list = [...CURRENT_JUNIORS_2026_27];
    if (list.length >= 10) {
      const [tenth] = list.splice(9, 1);
      list.splice(6, 0, tenth);
    }
    return list;
  })();

  return (
    <div className="min-h-screen overflow-x-hidden text-white">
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

            {/* Current Season Leadership & Heads (Balanced 3 × 2 Centered Layout) */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="text-left mb-12"
              >
                <h2 className="display-xl text-[32px] text-white mb-2">
                  Current Season Leadership &amp; Heads (2026–27)
                </h2>
                <p className="text-[14px] text-zinc-400">
                  Active 2026–27 leadership preparing for competition at the
                  start of 2027; prior cohorts (2022–26) are archived in Past
                  Cohorts.
                </p>
              </motion.div>

              <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                {CURRENT_SQUAD.map((member, idx) => {
                  const linkedinUrl =
                    SQUAD_LINKEDIN[member.name] ?? SQUAD_LINKEDIN_BY_INDEX[idx];

                  return (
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
                          <span className="font-display text-[12px] font-bold tracking-[0.16em] text-[#F2B84B]">
                            0{idx + 1}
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
                        <p className="mt-1.5 inline-block px-2.5 py-0.5 bg-white/[0.04] border border-white/10 text-[11.5px] font-medium text-zinc-300">
                          {member.division}
                        </p>
                        <p className="mt-4 pt-4 border-t border-white/10 text-[13.5px] leading-[1.65] text-zinc-300 max-w-[34ch]">
                          {member.focus}
                        </p>
                      </div>

                      {/* Docked Bottom LinkedIn Bar */}
                      {linkedinUrl && (
                        <a
                          href={linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="w-full border-t border-white/15 bg-black/60 hover:bg-[#F2B84B]/10 px-6 py-3.5 flex items-center justify-between text-[11.5px] font-display font-bold uppercase tracking-[0.14em] text-zinc-300 hover:text-[#F2B84B] transition-colors duration-200"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/socials/linkedin.svg"
                              alt=""
                              aria-hidden="true"
                              onError={(e) => {
                                const img = e.currentTarget;
                                if (!img.dataset.fallback) {
                                  img.dataset.fallback = "1";
                                  img.src = "/socials/linkedin.png";
                                }
                              }}
                              className="h-4 w-4 object-contain shrink-0"
                            />
                            <span>Connect on LinkedIn</span>
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#F2B84B] transition-colors"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            </div>

            {/* Junior Team Members (2026–27) — Clean Matte Cards Without Circles */}
            <div className="border-t border-white/15 pt-16">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 text-left"
              >
                <div>
                  <span className="section-eyebrow text-[#F2B84B] block mb-1.5">
                    2026–27 Cohort · {orderedJuniors.length} Members
                  </span>
                  <h2 className="display-xl text-[28px] sm:text-[32px] text-white">
                    Junior Team Members (2026–27)
                  </h2>
                </div>
                <span className="text-[12px] font-display font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Core Engineering &amp; Operations Roster
                </span>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {orderedJuniors.map((junior, idx) => (
                  <motion.div
                    key={junior.name}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.45,
                      delay: (idx % 5) * 0.06,
                      ease: EASE,
                    }}
                    className="group bg-zinc-950 border border-white/15 border-l-2 border-l-[#F2B84B]/70 hover:border-[#F2B84B] hover:border-l-[#F2B84B] px-5 py-4 text-left transition-colors duration-200 flex flex-col justify-between min-h-[92px]"
                  >
                    <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#F2B84B] block mb-2">
                      {String(idx + 1).padStart(2, "0")} · JUNIOR
                    </span>

                    <p className="font-display text-[16px] font-bold text-white leading-snug group-hover:text-[#F2B84B] transition-colors">
                      {junior.name}
                    </p>
                  </motion.div>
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