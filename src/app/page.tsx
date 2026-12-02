"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Partners from "./components/Partners";
import { HELIOS_CARS } from "@/data/carsData";

export default function Home() {
  const featuredCars = HELIOS_CARS.slice(0, 3);

  return (
    <div className="min-h-screen bg-helios-dark text-slate-100 overflow-hidden">
      
      {/* 1. Flagship Hero Banner */}
      <Hero />

      {/* 2. Quick Highlights Banner: The 4 Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Our Story",
              sub: "Pioneering Since 2015",
              link: "/about",
              cta: "Read About Us",
              icon: "🌱",
              color: "hover:border-emerald-500/40",
            },
            {
              title: "The Fleet",
              sub: "5 Generations Built",
              link: "/cars",
              cta: "Explore Cars",
              icon: "🏎️",
              color: "hover:border-amber-500/40",
            },
            {
              title: "Dual Champions",
              sub: "Asia #1 Solar Team",
              link: "/legacy-achievements",
              cta: "View Honors",
              icon: "🏆",
              color: "hover:border-yellow-500/40",
            },
            {
              title: "The Team",
              sub: "45+ Passionate Engineers",
              link: "/team",
              cta: "Meet The Team",
              icon: "👥",
              color: "hover:border-cyan-500/40",
            },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.link}
              className={`p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between ${item.color}`}
            >
              <div>
                <span className="text-3xl mb-2 block">{item.icon}</span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {item.sub}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors mt-0.5">
                  {item.title}
                </h3>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                <span>{item.cta}</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Cars Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase">
              Electric Solar Fleet
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mt-3">
              Engineered For The Track
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-xl">
              From our flagship Helios 3.0 to the undefeated Asian champion Merlin, explore the vehicles defining sustainable student motorsport.
            </p>
          </div>
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-md self-start md:self-auto"
          >
            <span>View All Cars & Specs</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <div
              key={car.id}
              className="rounded-3xl bg-black/50 border border-white/10 overflow-hidden group hover:border-amber-400/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-white/5 overflow-hidden">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-400 text-[10px] font-mono font-bold border border-white/10">
                      {car.year}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-amber-400 text-helios-midnight text-[10px] font-bold uppercase">
                      {car.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2 line-clamp-3">
                    {car.summary}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/10 text-xs font-mono">
                    <div className="text-slate-400">
                      Top Speed: <span className="text-amber-400 font-bold">{car.specs.topSpeed}</span>
                    </div>
                    <div className="text-slate-400">
                      Range: <span className="text-emerald-400 font-bold">{car.specs.range}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="/cars"
                  className="w-full block text-center py-2 rounded-xl bg-white/5 hover:bg-white/15 text-white font-semibold text-xs transition-colors border border-white/10"
                >
                  Technical Details & Matrix →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Legacy Banner: Dual Asian Champions Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 border-t border-white/5">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-500/10 via-black/80 to-emerald-500/10 border border-amber-400/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase">
                Asia #1 Solar Team
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mt-4">
                Historic Dual Asian Champions
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed max-w-2xl">
                DJS Helios made collegiate motorsport history by becoming the first and only team to simultaneously capture both the ESVC and IASC Overall Championship trophies, cementing DJSCE as Asia&apos;s leading solar race team.
              </p>
              <div className="mt-8 flex items-center gap-4 flex-wrap">
                <Link
                  href="/legacy-achievements"
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
                >
                  Explore Legacy & Achievements →
                </Link>
                <Link
                  href="/about"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10"
                >
                  Our 2015 - 2026 Journey
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl bg-black/60 border border-amber-400/40 p-4 flex items-center justify-center shadow-2xl">
                <Image
                  src="/hall-of-fame/trophy.png"
                  alt="Asian Championship Trophy"
                  width={180}
                  height={180}
                  className="object-contain filter drop-shadow-[0_0_25px_rgba(242,184,75,0.7)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Spotlight Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-widest uppercase">
              Current & Past Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mt-3">
              The Minds Behind Helios
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-xl">
              Meet our multidisciplinary engineers spanning Chassis, Powertrain, Electronics, SSB, Autonomous Strategy, and Marketing.
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10 self-start md:self-auto"
          >
            <span>Meet Current & Past Team →</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { dept: "Chassis", icon: "📐", role: "Spaceframes & Carbon Composites" },
            { dept: "SSB", icon: "⚙️", role: "Suspension, Steering & Brakes" },
            { dept: "Powertrain", icon: "⚡", role: "BLDC Hub Motor & Drive Transmission" },
            { dept: "Electronics", icon: "🔋", role: "Solar PV, MPPT & Custom BMS" },
            { dept: "Marketing", icon: "📢", role: "Corporate Relations & Media" },
            { dept: "Autonomous", icon: "🤖", role: "CAN Telemetry & Race Strategy" },
          ].map((d, i) => (
            <Link
              key={i}
              href="/team"
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amber-400/40 transition-all text-center group"
            >
              <div className="text-2xl mb-1.5">{d.icon}</div>
              <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                {d.dept}
              </h4>
              <p className="text-[11px] text-slate-400 leading-tight mt-1 line-clamp-2">
                {d.role}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Media Gallery */}
      <Gallery />

      {/* 7. Corporate Partners Ticker */}
      <Partners />

      {/* 8. Call to Action Banner: Contact Us */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/[0.05] to-black/80 border border-white/10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-24 bg-amber-500/20 blur-[100px] pointer-events-none" />
          <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase">
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-4 uppercase">
            Ready to Collaborate with <span className="text-amber-400">DJS Helios</span>?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3 leading-relaxed">
            Whether you are interested in corporate sponsorship, joining our engineering team, or featuring our technology in the media, our doors at DJSCE are always open.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95"
            >
              Contact Us Today →
            </Link>
            <Link
              href="/partners"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10"
            >
              Partner With Helios
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}