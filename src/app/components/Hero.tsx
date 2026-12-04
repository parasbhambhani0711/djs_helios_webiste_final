"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

const HERO_MEDIA = [
  {
    src: "/gallery/hero-track-mp4.mp4",
    poster: "/archive/esvc-red-track-4k.jpg",
    label: "DJS Helios solar electric vehicle racing on track",
    objectPos: "object-center",
  },
  {
    src: "/gallery/campus-car-run.mp4",
    poster: "/gallery/hero-track.png",
    label: "DJS Helios solar car dynamic run",
    objectPos: "object-[50%_20%]",
  },
  {
    src: "/gallery/workshop-action-1080p.mp4",
    poster: "/archive/workshop-welding-2.jpg",
    label: "DJS Helios chassis welding, CNC milling, and fabrication",
    objectPos: "object-center",
  },
  {
    src: "/gallery/seasons/2025-26/video-04.mp4",
    poster: "/gallery/seasons/2025-26/team-track-02.jpeg",
    label: "DJS Helios crew cheering and supporting the vehicle at track",
    objectPos: "object-[50%_40%]",
  },
];

export default function Hero() {
  const [mediaIdx, setMediaIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const current = HERO_MEDIA[mediaIdx];

  const prevSlide = () =>
    setMediaIdx((i) => (i - 1 + HERO_MEDIA.length) % HERO_MEDIA.length);
  const nextSlide = () =>
    setMediaIdx((i) => (i + 1) % HERO_MEDIA.length);

  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta < 0) nextSlide();
          else prevSlide();
        }
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-24 pb-20 border-b border-white/15 touch-pan-y"
    >
      {/* Dynamic Background Video Reels */}
      <video
        key={current.src}
        src={current.src}
        poster={current.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={current.label}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${current.objectPos} opacity-85 transition-opacity duration-500`}
      />

      {/* Centered Radial + Linear Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.42)_55%,rgba(0,0,0,0.82)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black"
      />

      {/* Centered Clean Designer Typography */}
      <div className="relative z-10 max-w-[960px] w-full mx-auto px-5 sm:px-7 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B84B] mb-3 animate-rise">
          Solar Electric Vehicle Team · Est. 2015
        </p>

        <h1
          className="display-xl uppercase text-[clamp(3.3rem,8.4vw,6.8rem)] leading-[0.92] text-white animate-rise"
          style={{
            textShadow: "0 14px 44px rgba(0,0,0,0.85)",
            animationDelay: "60ms",
          }}
        >
          DJS <span className="text-[#F2B84B]">Helios</span>
        </h1>

        <p
          className="mt-4 mx-auto max-w-[46ch] text-[15px] sm:text-[17px] leading-relaxed text-zinc-200 animate-rise"
          style={{
            textShadow: "0 4px 18px rgba(0,0,0,0.85)",
            animationDelay: "130ms",
          }}
        >
          Student-built solar race cars at Dwarkadas J. Sanghvi College of
          Engineering—from workshop welds to national titles.
        </p>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-6 animate-rise"
          style={{ animationDelay: "200ms" }}
        >
          <Link
            href="/partners"
            className="btn-chamfer inline-flex items-center gap-2.5 bg-[#F2B84B] hover:bg-[#DFA232] active:scale-[0.98] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-all duration-200"
          >
            Partner With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/cars"
            className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:text-[#F2B84B] border-b border-white/40 hover:border-[#F2B84B] pb-1 transition-all duration-300"
          >
            View Solar Cars
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Smooth Media Controls */}
      <div className="absolute bottom-7 left-0 right-0 z-10 max-w-[1160px] mx-auto px-5 sm:px-7 flex items-center justify-between gap-4">
        <a
          href="#about-us"
          aria-label="Scroll down to About Us"
          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-[#F2B84B] transition-colors"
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
              className={`h-[3px] transition-all duration-300 cursor-pointer ${
                idx === mediaIdx
                  ? "w-10 bg-[#F2B84B]"
                  : "w-5 bg-white/35 hover:bg-white/65"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero video"
            className="btn-chamfer-sm flex h-10 w-10 items-center justify-center bg-black/75 hover:bg-[#F2B84B] active:scale-95 text-white hover:text-black transition-all duration-200 cursor-pointer"
            style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.28)" }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero video"
            className="btn-chamfer-sm flex h-10 w-10 items-center justify-center bg-[#F2B84B] hover:bg-[#DFA232] active:scale-95 text-black transition-all duration-200 cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
