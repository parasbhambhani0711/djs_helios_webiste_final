"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#191933] px-6 pb-24 pt-32">
      {/* Skylark-inspired Radial Sky + Subtle Looping Track Video */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 8%, #2b6cb0 0%, #1c4a7d 38%, #191933 78%)",
        }}
      />
      <video
        src="/gallery/hero-track-mp4.mp4"
        poster="/gallery/hero-track.png"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#191933]/40 via-transparent to-[#191933]/80 pointer-events-none"
      />

      {/* Telemetry HUD Corners (Skylark signature) */}
      <div className="absolute inset-x-5 top-24 flex justify-between gap-4 font-mono-hud text-[10px] uppercase tracking-[0.12em] text-white/70 sm:inset-x-8 sm:text-[11px]">
        <div className="flex flex-col gap-1.5">
          <div>SOLAR ARRAY 197W</div>
          <div>PACK 48V · 6.96 KWH</div>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 text-right">
          <div>RANGE 80–100 KM</div>
          <div className="truncate">Mumbai · 19.11N 72.84E</div>
        </div>
      </div>

      {/* Centered Display Title + Tagline + Pill CTAs */}
      <div className="relative mx-auto max-w-[1100px] text-center">
        <h1
          className="display-xl text-balance text-[clamp(2.6rem,9.2vw,8.25rem)] text-white"
          style={{
            textShadow: "0 8px 40px rgba(25,25,51,0.5)",
            animation: "rise 900ms cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          DJS Helios
        </h1>
        <p
          className="mx-auto mt-6 max-w-[48ch] text-[clamp(1rem,2vw,1.45rem)] text-white/90"
          style={{
            animation: "rise 900ms cubic-bezier(0.22, 1, 0.36, 1) 160ms both",
          }}
        >
          Built by students. Powered by the sun.
        </p>
        <div
          className="mt-9 flex flex-wrap justify-center gap-3.5"
          style={{
            animation: "rise 900ms cubic-bezier(0.22, 1, 0.36, 1) 320ms both",
          }}
        >
          <Link
            href="/cars"
            className="rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
          >
            Explore Editions
          </Link>
          <Link
            href="/legacy-achievements"
            className="rounded-full border border-white/50 hover:border-white px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
          >
            Competition Record
          </Link>
        </div>
      </div>

      {/* Scroll Cue */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-2 font-mono-hud text-[10px] uppercase tracking-[0.22em] text-white/70"
        style={{ animation: "cue 2.4s ease-in-out infinite" }}
      >
        <div>Scroll to explore</div>
        <div className="h-6 w-px bg-gradient-to-b from-white/70 to-transparent" />
      </div>
    </section>
  );
}
