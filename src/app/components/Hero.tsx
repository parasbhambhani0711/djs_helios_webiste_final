"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-black px-6 pt-24 pb-20 text-center border-b border-white/15"
    >
      {/* Light, Vibrant Race & Track Background Video */}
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

      {/* Minimal Vignette Keeping Track Footage Clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.14)_0%,rgba(0,0,0,0.48)_78%,#000000_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"
      />

      {/* Subtle Motorsport Speed-Tick Corner Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-6 sm:right-12 h-2.5 w-24 speed-ticks opacity-75"
      />

      {/* Centered Identity + Catchy Sponsor Subtitle */}
      <div className="relative z-10 mx-auto max-w-[960px]">
        <p className="section-eyebrow text-[#FACC15] mb-4 animate-rise">
          Dwarkadas J. Sanghvi College of Engineering · Mumbai
        </p>

        <h1
          className="display-xl italic text-[clamp(3.2rem,9.5vw,7.6rem)] uppercase tracking-[-0.02em] text-white animate-rise"
          style={{
            textShadow: "0 14px 48px rgba(0,0,0,0.75)",
            animationDelay: "60ms",
          }}
        >
          DJS <span className="text-[#FACC15]">Helios</span>
        </h1>

        <p
          className="mx-auto mt-5 max-w-[38ch] font-display text-[clamp(1.25rem,2.6vw,1.95rem)] font-semibold leading-snug text-white animate-rise"
          style={{
            textShadow: "0 6px 24px rgba(0,0,0,0.65)",
            animationDelay: "140ms",
          }}
        >
          Solar Electric Is The Future. We Engineer It On Track.
        </p>

        <p
          className="mx-auto mt-4 max-w-[54ch] text-[15px] sm:text-[16px] leading-relaxed text-zinc-100 animate-rise"
          style={{
            textShadow: "0 4px 16px rgba(0,0,0,0.75)",
            animationDelay: "210ms",
          }}
        >
          India&apos;s student-driven Solar Electric Vehicle committee—turning
          photovoltaic engineering and undergraduate talent into national
          championship hardware.
        </p>

        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-4 animate-rise"
          style={{ animationDelay: "280ms" }}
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
            className="btn-chamfer inline-flex items-center border border-white/50 bg-black/45 hover:border-[#FACC15] hover:text-[#FACC15] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors"
          >
            Explore Story
          </a>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <a
        href="#about-us"
        aria-label="Scroll down to About Us"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80 hover:text-[#FACC15] transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
