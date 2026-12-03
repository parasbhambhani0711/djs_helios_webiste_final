"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

const HERO_MEDIA = [
  {
    type: "video" as const,
    src: "/gallery/hero-track-mp4.mp4",
    poster: "/gallery/hero-track.png",
    label: "Solar electric vehicle track testing",
  },
  {
    type: "image" as const,
    src: "/archive/esvc-red-track-4k.jpg",
    label: "DJS Helios solar race car competing on track",
  },
  {
    type: "image" as const,
    src: "/hall-of-fame/timeline/2026.jpg",
    label: "DJS Helios SEVC 2026 competition car",
  },
  {
    type: "video" as const,
    src: "/gallery/workshop.mp4",
    poster: "/archive/workshop-welding-2.jpg",
    label: "DJS Helios student workshop fabrication",
  },
];

export default function Hero() {
  const [mediaIdx, setMediaIdx] = useState(0);
  const current = HERO_MEDIA[mediaIdx];

  const prevSlide = () =>
    setMediaIdx((i) => (i - 1 + HERO_MEDIA.length) % HERO_MEDIA.length);
  const nextSlide = () =>
    setMediaIdx((i) => (i + 1) % HERO_MEDIA.length);

  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-24 pb-20 border-b border-white/15"
    >
      {/* Dynamic Track Video / Photo Background */}
      {current.type === "video" ? (
        <video
          key={current.src}
          src={current.src}
          poster={current.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-label={current.label}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        />
      ) : (
        <Image
          key={current.src}
          src={current.src}
          alt={current.label}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover opacity-85"
        />
      )}

      {/* Directional Motorsport Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/88 via-black/48 to-black/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black"
      />

      {/* Top-Right Halftone + Speed-Tick Chevron Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-5 sm:right-10 flex items-center gap-2 opacity-90"
      >
        <span className="h-6 w-20 halftone-dots" />
        <span className="h-4 w-20 speed-ticks" />
        <span className="h-4 w-8 bg-[#FACC15] slant-photo" />
      </div>

      {/* Constant Left-Aligned Editorial Hero Text Throughout Slides */}
      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-5 sm:px-7 text-left">
        <div className="max-w-[600px]">
          <p className="section-eyebrow italic text-[#FACC15] mb-3 animate-rise">
            Dwarkadas J. Sanghvi College of Engineering · Mumbai
          </p>

          <h1
            className="display-xl italic uppercase text-[clamp(3.1rem,7vw,6.2rem)] leading-[0.94] text-white animate-rise"
            style={{
              textShadow: "0 12px 42px rgba(0,0,0,0.8)",
              animationDelay: "60ms",
            }}
          >
            DJS <span className="text-[#FACC15]">Helios</span>
          </h1>

          <p
            className="mt-4 font-display italic text-[clamp(1.2rem,2.3vw,1.72rem)] font-bold leading-snug text-white animate-rise"
            style={{
              textShadow: "0 6px 24px rgba(0,0,0,0.7)",
              animationDelay: "130ms",
            }}
          >
            Solar Electric Is The Future. We Engineer It On Track.
          </p>

          <p
            className="mt-4 max-w-[46ch] text-[15px] sm:text-[16px] leading-relaxed text-zinc-200 animate-rise"
            style={{
              textShadow: "0 4px 16px rgba(0,0,0,0.8)",
              animationDelay: "200ms",
            }}
          >
            India&apos;s student-driven Solar Electric Vehicle committee—turning
            photovoltaic engineering and undergraduate talent into national
            championship hardware.
          </p>

          <div
            className="mt-8 animate-rise"
            style={{ animationDelay: "260ms" }}
          >
            <Link
              href="/partners"
              className="btn-chamfer inline-flex items-center gap-2.5 bg-[#FACC15] hover:bg-[#EAB308] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-colors"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Controls: Slide Progress Bars + < > Media Switcher */}
      <div className="absolute bottom-7 left-0 right-0 z-10 max-w-[1160px] mx-auto px-5 sm:px-7 flex items-center justify-between gap-4">
        <a
          href="#about-us"
          aria-label="Scroll down to About Us"
          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-[#FACC15] transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
        </a>

        <div className="flex items-center gap-2">
          {HERO_MEDIA.map((m, idx) => (
            <button
              key={m.src}
              type="button"
              aria-label={`Show hero background ${idx + 1}: ${m.label}`}
              onClick={() => setMediaIdx(idx)}
              className={`h-1 transition-all cursor-pointer ${
                idx === mediaIdx
                  ? "w-10 bg-white"
                  : "w-5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero video or photo"
            className="btn-chamfer flex h-10 w-10 items-center justify-center bg-[#FACC15] hover:bg-[#EAB308] text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero video or photo"
            className="btn-chamfer flex h-10 w-10 items-center justify-center bg-[#FACC15] hover:bg-[#EAB308] text-black transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
