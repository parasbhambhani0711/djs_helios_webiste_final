"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import HallOfFame from "../components/HallOfFame";

export default function LegacyAchievementsPage() {
  const trophyHighlights = [
    { title: "Champions of Asia", event: "ESVC 2018", icon: "👑", desc: "Outperformed ~120 international teams to claim the Asian crown." },
    { title: "IASC Champions", event: "IASC 2018", icon: "🏆", desc: "Historic dual victory — simultaneously holding both major Asian titles." },
    { title: "AIR 5 Overall", event: "SEVC 2025 & 2026", icon: "🥇", desc: "Consistent top-tier national performance against premier IITs and NITs." },
    { title: "Go Green Award", event: "ESVC 2017", icon: "🌱", desc: "Recognized on our maiden debut for superior green energy engineering." },
  ];

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-[450px] h-[450px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            Honors & Hall of Fame
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            Legacy & <span className="text-amber-400">Achievements</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-4">
            A decade of relentless innovation, national championships, and historic victories across Asia&apos;s premier collegiate solar racing competitions.
          </p>
        </motion.div>

        {/* Asian Championship Milestone Centerpiece */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500/15 via-black/80 to-emerald-500/15 border border-amber-400/30 shadow-[0_0_35px_rgba(242,184,75,0.15)] max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                Historic Milestone
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                The Undefeated Dual Asian Champions
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
                DJS Helios remains the <span className="text-amber-300 font-bold">first and only student team</span> in collegiate history to simultaneously hold both the Electric Solar Vehicle Championship (ESVC) and Indo Asian Solar Challenge (IASC) overall winner trophies.
              </p>
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-black/60 border border-amber-400/40 p-2 flex items-center justify-center flex-shrink-0 shadow-xl">
              <Image
                src="/hall-of-fame/trophy.png"
                alt="Championship Trophy"
                width={90}
                height={90}
                className="object-contain filter drop-shadow-[0_0_15px_rgba(242,184,75,0.6)]"
              />
            </div>
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 max-w-5xl mx-auto">
          {trophyHighlights.map((t, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-left hover:border-amber-400/40 transition-colors"
            >
              <div className="text-2xl mb-1">{t.icon}</div>
              <div className="text-xs font-mono font-bold text-amber-400">{t.event}</div>
              <h3 className="text-sm font-bold text-white mt-0.5">{t.title}</h3>
              <p className="text-[11px] text-slate-400 leading-normal mt-1">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Complete HallOfFame Component (Timeline, Achievements, Press Media) */}
      <HallOfFame />

      {/* Scrutiny & Track Clearance Gallery Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
            Proof of Scrutiny
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
            Track Certified & Scrutiny Cleared
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Every vehicle undergoes stringent technical inspections, brake tests, emergency egress drills, and tilt-table examinations.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { img: "/gallery/cleared-sticker.jpeg", caption: "Official Dynamic Clearance Sticker" },
            { img: "/gallery/trophy-1.jpeg", caption: "National Championship Podiums" },
            { img: "/gallery/trophy-2.jpeg", caption: "Innovation & Design Trophies" },
            { img: "/gallery/proof-1.jpeg", caption: "Technical Inspection Validation" },
          ].map((item, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden border border-white/10 bg-black/40 relative aspect-square flex flex-col justify-end p-3"
            >
              <Image
                src={item.img}
                alt={item.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <p className="relative z-10 text-[11px] font-mono font-semibold text-slate-200">
                {item.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95"
          >
            <span>Partner With Our Championship Program</span>
            <span>→</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
