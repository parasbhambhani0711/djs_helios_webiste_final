"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#06090F] px-6 pt-24 pb-20 text-center border-b border-white/10"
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
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />

      {/* Cinematic Dark Vignette for Sharp Foreground Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,9,15,0.45)_0%,rgba(6,9,15,0.82)_72%,#06090F_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06090F]/75 via-transparent to-[#06090F]"
      />

      {/* Centered Identity + Catchy Sponsor Subtitle */}
      <div className="relative z-10 mx-auto max-w-[960px]">
        <p className="section-eyebrow text-[#FBBF24] mb-4 animate-rise">
          Dwarkadas J. Sanghvi College of Engineering · Mumbai
        </p>

        <h1
          className="display-xl text-[clamp(3.2rem,9.5vw,7.4rem)] uppercase tracking-[-0.02em] text-white animate-rise"
          style={{
            textShadow: "0 14px 48px rgba(0,0,0,0.65)",
            animationDelay: "60ms",
          }}
        >
          DJS <span className="text-[#FBBF24]">Helios</span>
        </h1>

        <p
          className="mx-auto mt-5 max-w-[38ch] font-display text-[clamp(1.25rem,2.6vw,1.95rem)] font-semibold leading-snug text-white animate-rise"
          style={{ animationDelay: "140ms" }}
        >
          Solar Electric Is The Future. We Engineer It On Track.
        </p>

        <p
          className="mx-auto mt-4 max-w-[54ch] text-[15px] sm:text-[16px] leading-relaxed text-slate-200 animate-rise"
          style={{ animationDelay: "210ms" }}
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
            className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-7 py-3.5 text-[14px] font-bold text-[#06090F] transition-transform hover:-translate-y-0.5"
          >
            Partner With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="#about-us"
            className="inline-flex items-center rounded-full border border-white/35 bg-[#06090F]/50 hover:border-[#FBBF24] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors"
          >
            Explore Our Story
          </a>
        </div>
      </div>

      {/* Minimal Scroll Hint */}
      <a
        href="#about-us"
        aria-label="Scroll down to About Us"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300 hover:text-[#FBBF24] transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
