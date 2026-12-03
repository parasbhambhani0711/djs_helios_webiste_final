"use client";

import Link from "next/link";
import { Sun, BatteryCharging, Zap, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      aria-label="DJS Helios introduction"
      className="relative w-full overflow-hidden bg-[#070B12] text-white pt-28 pb-20 lg:pt-36 lg:pb-24 solar-cell-grid border-b border-white/10"
    >
      {/* Subtle warm solar & clean EV atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#F59E0B]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] right-[-5%] h-[380px] w-[380px] rounded-full bg-[#10B981]/12 blur-3xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Clear Solar Electric Identity */}
        <div className="lg:col-span-6 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-[#FBBF24]/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FBBF24] mb-6">
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            Solar Electric Vehicle Committee · Est. 2015
          </div>

          <h1 className="display-xl text-[clamp(2.5rem,5.4vw,4.6rem)] text-white animate-rise">
            Engineering{" "}
            <span className="text-[#FBBF24]">Solar Electric</span> Vehicles.
          </h1>

          <p
            className="mt-6 max-w-[54ch] text-[17px] leading-[1.7] text-slate-300 animate-rise"
            style={{ animationDelay: "90ms" }}
          >
            DJS Helios is the official student-run solar car committee of
            Dwarkadas J. Sanghvi College of Engineering, Mumbai—designing,
            fabricating, and racing clean photovoltaic electric vehicles across
            India.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-4 animate-rise"
            style={{ animationDelay: "180ms" }}
          >
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-semibold text-[#070B12] transition-colors"
            >
              Explore Solar Editions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex items-center rounded-full border border-white/30 hover:border-[#FBBF24] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors"
            >
              Sponsor Our Build
            </Link>
          </div>

          {/* Unmistakable Solar -> Battery -> Electric Motor Flow */}
          <dl className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#FBBF24]">
                <Sun className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Photovoltaic Roof
                </dt>
                <dd className="text-[14px] font-semibold text-white mt-0.5">
                  Monocrystalline Array
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/15 text-[#34D399]">
                <BatteryCharging className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Battery Pack
                </dt>
                <dd className="text-[14px] font-semibold text-white mt-0.5">
                  48V · 6.96 kWh LiFePO4
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Electric Drive
                </dt>
                <dd className="text-[14px] font-semibold text-white mt-0.5">
                  4.5 kW Hub Motor
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right: Framed Track Film & Live Track Caption */}
        <div className="lg:col-span-6">
          <figure className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0E1624] shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
            <div className="relative aspect-[16/10] w-full">
              <video
                src="/gallery/hero-track-mp4.mp4"
                poster="/gallery/hero-track.png"
                autoPlay
                muted
                loop
                playsInline
                aria-label="DJS Helios solar electric vehicle driving during track testing"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-transparent"
              />
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#0E1624] border-t border-white/10 text-[13px] text-slate-300">
              <span className="font-medium text-white">
                Track &amp; Endurance Validation
              </span>
              <span className="text-[#34D399] font-medium">
                80–100 km Solar-Battery Combined Range
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
