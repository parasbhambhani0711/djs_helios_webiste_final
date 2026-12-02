"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import About from "../components/About";

export default function AboutPage() {
  const values = [
    {
      icon: "⚡",
      title: "Clean Mobility",
      desc: "Harnessing 100% renewable solar energy to engineer zero-emission, high-efficiency endurance electric vehicles.",
    },
    {
      icon: "🛠️",
      title: "Hands-on Engineering",
      desc: "Empowering 45+ undergraduate engineers with real-world CAD/CAE simulations, composite manufacturing, and track telemetry.",
    },
    {
      icon: "🏆",
      title: "Championship Pedigree",
      desc: "Proven track record as the first and only student team ever to hold both ESVC and IASC Asian Championship titles simultaneously.",
    },
    {
      icon: "🤝",
      title: "Industry Collaboration",
      desc: "Working alongside industry leaders like Waaree Energies, SolidWorks, and Ansys to translate classroom theory into racetrack victories.",
    },
  ];

  const milestones = [
    { year: "2015", event: "Founded at DJSCE", desc: "A visionary student initiative to pioneer electric solar mobility in Mumbai." },
    { year: "2017", event: "Version 01 Debut", desc: "Won the prestigious Go Green Award at ESVC 2017." },
    { year: "2018", event: "Asian Double Champions", desc: "Crowned Champions of Asia at ESVC 2018 and Champions of IASC 2018 simultaneously." },
    { year: "2019", event: "The Defender (v03)", desc: "1st Place in Business Plan & Cost Report; AIR 7 overall out of 120 Asian teams." },
    { year: "2024-25", event: "Helios 2.5 Campaign", desc: "AIR 5 at SEVC 2025 and AIR 6 at BSVC 2024 with flawless 70km endurance." },
    { year: "2026", event: "Helios 3.0 Generation", desc: "Pioneering the custom 3-wheeler aerodynamic solar platform at SEVC 2026." },
  ];

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Page Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            About DJS Helios
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            Pioneering <span className="text-amber-400">Solar Mobility</span> Since 2015
          </h1>
          <p className="text-slate-300 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mt-6">
            DJS Helios is the official student-run Electric Solar Vehicle Team of Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai. We design, simulate, and manufacture race-winning electric solar vehicles to raise awareness of sustainable transportation.
          </p>
        </motion.div>

        {/* Quick Numbers Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
          {[
            { label: "Founded", value: "2015" },
            { label: "Active Engineers", value: "45+" },
            { label: "Championship Titles", value: "Dual Asia #1" },
            { label: "Clean Energy", value: "100% Solar" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-xl text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-helios">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
            Our Core Principles
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            The foundation behind every bolt turned and every lap clocked on track.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-400/40 transition-all hover:-translate-y-1 group"
            >
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                {v.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reusable Rich Department Explorer Component */}
      <About />

      {/* Journey Timeline */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
            Evolution
          </span>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
            A Decade of Engineering Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-black/40 border border-white/10 relative overflow-hidden group hover:border-amber-400/40 transition-all"
            >
              <div className="text-xs font-mono font-bold text-amber-400 mb-1">
                {m.year}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                {m.event}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Footer on About */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Interested in seeing our machines on track?
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Explore our five generations of championship-winning electric solar vehicles.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/cars"
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95"
            >
              View Our Fleet →
            </Link>
            <Link
              href="/team"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-all border border-white/10"
            >
              Meet The Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
