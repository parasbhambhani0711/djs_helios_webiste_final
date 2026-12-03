"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HELIOS_CARS } from "@/data/carsData";

export default function CarsPage() {
  const [selectedCarId, setSelectedCarId] = useState(HELIOS_CARS[0].id);
  const currentCar = HELIOS_CARS.find((c) => c.id === selectedCarId) || HELIOS_CARS[0];

  return (
    <div className="min-h-screen bg-helios-dark pt-24 pb-20 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-emerald-500/10 blur-[160px] pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase inline-block mb-4">
            Vehicle Lineup & Prototyping
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase">
            The <span className="text-amber-400">Helios Fleet</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-4">
            From our founding 2017 prototype to the championship-winning Merlin and the next-generation Helios 3.0, discover a decade of aerodynamic and solar innovation.
          </p>
        </motion.div>

        {/* Vehicle Selector Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mt-10">
          {HELIOS_CARS.map((car) => {
            const isSelected = car.id === selectedCarId;
            return (
              <button
                key={car.id}
                onClick={() => setSelectedCarId(car.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                  isSelected
                    ? "bg-amber-400 text-helios-midnight shadow-[0_0_20px_rgba(242,184,75,0.4)] scale-105"
                    : "bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                <span>{car.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isSelected
                      ? "bg-black/20 text-helios-midnight"
                      : "bg-white/10 text-amber-400"
                  }`}
                >
                  {car.year}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Vehicle Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCar.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Image with Status Badges (6 cols) */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10 group shadow-inner">
                  <Image
                    src={currentCar.image}
                    alt={currentCar.name}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                  
                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-helios-midnight font-bold text-xs uppercase tracking-wider shadow-lg">
                      {currentCar.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/80 text-emerald-400 border border-emerald-500/30 font-mono text-xs font-semibold backdrop-blur-md">
                      {currentCar.status}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10">
                    <span>Season: {currentCar.season}</span>
                    <span className="text-amber-400 font-bold">{currentCar.specs.wheelCount}</span>
                  </div>
                </div>

                {/* Subsystem Highlights Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <div className="text-[11px] text-slate-400 font-mono uppercase">Top Speed</div>
                    <div className="text-lg font-black text-amber-400 font-helios mt-0.5">
                      {currentCar.specs.topSpeed}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <div className="text-[11px] text-slate-400 font-mono uppercase">Track Range</div>
                    <div className="text-lg font-black text-emerald-400 font-helios mt-0.5">
                      {currentCar.specs.range}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <div className="text-[11px] text-slate-400 font-mono uppercase">Solar Array</div>
                    <div className="text-lg font-black text-white font-helios mt-0.5">
                      {currentCar.specs.solarOutput}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                    <div className="text-[11px] text-slate-400 font-mono uppercase">Motor Unit</div>
                    <div className="text-sm font-bold text-white truncate mt-1">
                      {currentCar.specs.motor}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Vehicle Narrative & Specs (6 cols) */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
                      {currentCar.version}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400 text-xs font-medium">
                      {currentCar.codename}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {currentCar.name}
                  </h2>
                  <h3 className="text-base text-amber-300 font-medium mt-1">
                    {currentCar.heroHeadline}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-4">
                    {currentCar.description}
                  </p>
                </div>

                {/* Key Engineering Features */}
                <div>
                  <h4 className="text-xs uppercase font-mono font-bold text-slate-300 tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {currentCar.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal">
                        <span className="text-amber-400 font-bold mt-0.5">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Competition Milestones */}
                <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                  <h4 className="text-xs uppercase font-mono font-bold text-amber-400 tracking-wider mb-2 flex items-center gap-2">
                    <span>🏆</span>
                    Racetrack Honors & Scrutiny Results
                  </h4>
                  <ul className="space-y-1.5">
                    {currentCar.achievements.map((ach, idx) => (
                      <li key={idx} className="text-xs text-slate-200 flex items-center gap-2">
                        <span className="text-amber-400 text-[10px]">★</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Fleet Comparison Matrix Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
            Technical Benchmark
          </span>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-tight mt-3">
            Fleet Specifications Comparison
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Side-by-side progression across five generations of DJS Helios electric solar vehicles.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md shadow-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-slate-300 font-mono uppercase text-[11px]">
                <th className="py-4 px-4 sm:px-6">Vehicle</th>
                <th className="py-4 px-4">Year</th>
                <th className="py-4 px-4">Layout</th>
                <th className="py-4 px-4">Chassis Type</th>
                <th className="py-4 px-4">Top Speed</th>
                <th className="py-4 px-4">Range</th>
                <th className="py-4 px-4">Solar PV Output</th>
                <th className="py-4 px-4 sm:px-6">Key Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300 font-mono">
              {HELIOS_CARS.map((car) => (
                <tr
                  key={car.id}
                  onClick={() => setSelectedCarId(car.id)}
                  className={`hover:bg-white/[0.06] transition-colors cursor-pointer ${
                    car.id === selectedCarId ? "bg-amber-500/10" : ""
                  }`}
                >
                  <td className="py-3.5 px-4 sm:px-6 font-bold text-white flex items-center gap-2">
                    <span className="text-amber-400">{car.version}</span>
                    <span>{car.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{car.year}</td>
                  <td className="py-3.5 px-4">{car.specs.wheelCount}</td>
                  <td className="py-3.5 px-4 text-slate-300">{car.specs.chassis}</td>
                  <td className="py-3.5 px-4 font-bold text-amber-400">{car.specs.topSpeed}</td>
                  <td className="py-3.5 px-4 text-emerald-400">{car.specs.range}</td>
                  <td className="py-3.5 px-4">{car.specs.solarOutput}</td>
                  <td className="py-3.5 px-4 sm:px-6 text-slate-200">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px]">
                      {car.badge}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Workshop Video & Track Teaser Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="rounded-3xl bg-black/50 border border-white/10 p-6 flex flex-col justify-between overflow-hidden relative group">
            <div>
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                Track Testing
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">
                Dynamic Racetrack Scrutiny
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Watch our solar vehicle navigate the rigorous dynamic endurance trials, tilt-table safety checks, and high-speed slalom tracks at the national championships.
              </p>
            </div>
            <div className="mt-6 aspect-video rounded-2xl overflow-hidden relative border border-white/10 bg-black">
              <video
                src="/gallery/hero-track-mp4.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-black/50 border border-white/10 p-6 flex flex-col justify-between overflow-hidden relative group">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
                R&D & Fabrication
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">
                In-House Fabrication Workshop
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                From precision TIG-welded spaceframes to custom battery enclosure wiring and carbon composite layups, see our engineers in action.
              </p>
            </div>
            <div className="mt-6 aspect-video rounded-2xl overflow-hidden relative border border-white/10 bg-black">
              <video
                src="/gallery/workshop.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

        {/* Bottom Navigation CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95"
          >
            <span>Meet The Engineers Who Built These Cars</span>
            <span>→</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
