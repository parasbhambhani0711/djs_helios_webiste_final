"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import { DIVISIONS } from "@/data/helios";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.18 } as const;

const TRACK_PROOF_ITEMS = [
  "Clean-Sheet In-House Fabrication",
  "National Endurance Scrutineering",
  "Seven Competition Editions (2017–2026)",
];

export default function SubsystemsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden text-white">
      <SubpageHeader
        label="Engineering Subsystems"
        title="Six divisions building one solar electric vehicle."
        description="Chassis, SSB, Powertrain, Electronics, Autonomous, and Marketing & PR operate collaboratively inside Dwarkadas J. Sanghvi College of Engineering."
        backHref="/#departments"
      />

      {/* Quick Anchor Index Strip */}
      <section
        aria-label="Division jump links"
        className="w-full border-b border-white/15 bg-black/90 backdrop-blur-md sticky top-20 z-30"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-3.5 flex flex-wrap gap-x-6 gap-y-2">
          {DIVISIONS.map((div) => (
            <a
              key={div.id}
              href={`#${div.id}`}
              className="text-[12px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-[#F2B84B] transition-colors"
            >
              <span className="text-[#F2B84B] mr-1.5">{div.number}</span>
              {div.title}
            </a>
          ))}
        </div>
      </section>

      {/* Six Divisions with Alternating Left -> Center & Right -> Center Scroll Animations */}
      <section className="w-full py-20 lg:py-24 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 divide-y divide-white/15">
          {DIVISIONS.map((division, idx) => {
            const fromRight = idx % 2 === 1;
            return (
              <motion.article
                key={division.id}
                id={division.id}
                initial={{ opacity: 0, x: fromRight ? 64 : -64 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EASE }}
                className="py-16 first:pt-0 last:pb-0 scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center will-change-transform"
              >
                <div
                  className={`lg:col-span-5 text-left ${
                    fromRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="section-eyebrow text-[#F2B84B] block mb-2">
                    Division {division.number}
                  </span>
                  <h2 className="font-display text-[32px] font-bold text-white leading-tight">
                    {division.title}
                  </h2>
                  <p className="mt-1.5 text-[14px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                    {division.subtitle}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.75] text-zinc-300">
                    {division.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                    {division.focusAreas.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-zinc-200"
                      >
                        <Check
                          className="h-4 w-4 text-[#F2B84B] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    fromRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="group relative aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/15 hover:border-[#F2B84B]/50 transition-colors duration-300">
                    <Image
                      src={division.image}
                      alt={division.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Clean Matte Editorial Track CTA (No Artificial Glows) */}
      <section
        aria-label="Explore solar vehicle editions"
        className="w-full border-t border-white/15 py-20 lg:py-24"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
            className="bg-zinc-950 border border-white/20 border-l-4 border-l-[#F2B84B]"
          >
            <div className="p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
              <div className="text-left max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 font-display text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F2B84B] mb-3">
                  <span>Track Validation</span>
                  <span className="h-px w-6 bg-white/25" aria-hidden="true" />
                  <span>2017 – 2026 Fleet</span>
                </div>

                <h2 className="display-xl uppercase text-[clamp(1.65rem,3.2vw,2.45rem)] text-white leading-[1.1]">
                  See how these divisions perform on track.
                </h2>

                <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.75] text-zinc-300">
                  Explore every competition solar electric vehicle built by DJS
                  Helios—from our debut 2017 prototype through our latest
                  endurance campaign.
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                <Link
                  href="/cars"
                  className="btn-chamfer group inline-flex items-center gap-3 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-black transition-all duration-200"
                >
                  <span>Explore Solar Editions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/legacy-achievements"
                  className="group inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-[#F2B84B] border-b border-white/25 hover:border-[#F2B84B] pb-0.5 transition-colors"
                >
                  View Competition Results
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Clean Hairline Footer Strip */}
            <div className="border-t border-white/15 bg-black/50 px-7 sm:px-10 lg:px-12 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              {TRACK_PROOF_ITEMS.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-[12px] font-medium text-zinc-300"
                >
                  <span className="font-display font-bold text-[#F2B84B]">
                    0{idx + 1}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    /
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}