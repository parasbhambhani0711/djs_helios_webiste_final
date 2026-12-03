"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-24 pb-20 border-b border-white/15"
    >
      {/* Full-bleed Race & Track Background Video */}
      <video
        src="/gallery/hero-track-mp4.mp4"
        poster="/gallery/hero-track.png"
        autoPlay
        muted
        loop
        playsInline
        aria-label="DJS Helios solar electric vehicle driving on the race track"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
      />

      {/* Directional Scrim (Dark Left for Sharp Copy -> Open Bright Track Video Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black"
      />

      {/* Top-Right Motorsport Speed-Tick Accent (img 3 corner energy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-6 sm:right-12 flex items-center gap-2 opacity-90"
      >
        <span className="h-3 w-20 speed-ticks" />
        <span className="h-3 w-6 bg-[#FACC15] slant-photo" />
      </div>

      {/* Left-Aligned Asymmetric Motorsport Hero Copy */}
      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-5 sm:px-7 text-left">
        <div className="max-w-[620px]">
          <p className="section-eyebrow italic text-[#FACC15] mb-3 animate-rise">
            Dwarkadas J. Sanghvi College of Engineering · Mumbai
          </p>

          <h1
            className="display-xl italic uppercase text-[clamp(3rem,7.2vw,6.2rem)] leading-[0.95] text-white animate-rise"
            style={{
              textShadow: "0 12px 40px rgba(0,0,0,0.75)",
              animationDelay: "60ms",
            }}
          >
            DJS <span className="text-[#FACC15]">Helios</span>
          </h1>

          <p
            className="mt-4 font-display italic text-[clamp(1.2rem,2.3vw,1.75rem)] font-bold leading-snug text-white animate-rise"
            style={{
              textShadow: "0 6px 24px rgba(0,0,0,0.65)",
              animationDelay: "130ms",
            }}
          >
            Solar Electric Is The Future. We Engineer It On Track.
          </p>

          <p
            className="mt-4 max-w-[46ch] text-[15px] sm:text-[16px] leading-relaxed text-zinc-200 animate-rise"
            style={{
              textShadow: "0 4px 16px rgba(0,0,0,0.75)",
              animationDelay: "200ms",
            }}
          >
            India&apos;s student-driven Solar Electric Vehicle committee—turning
            photovoltaic engineering and undergraduate talent into national
            championship hardware.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-4 animate-rise"
            style={{ animationDelay: "270ms" }}
          >
            <Link
              href="/partners"
              className="btn-chamfer inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-black transition-colors"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#about-us"
              className="btn-chamfer inline-flex items-center border border-white/50 bg-black/45 hover:border-[#FACC15] hover:text-[#FACC15] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors"
            >
              Explore Story
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Minimal Track Marker & Scroll Cue */}
      <div className="absolute bottom-7 left-0 right-0 z-10 max-w-[1160px] mx-auto px-5 sm:px-7 flex items-center justify-between">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-1 w-10 bg-[#FACC15]" />
          <span className="h-1 w-5 bg-white/35" />
          <span className="h-1 w-5 bg-white/35" />
        </div>

        <a
          href="#about-us"
          aria-label="Scroll down to About Us"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-[#FACC15] transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
