"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

const HERO_SLIDES = [
  {
    type: "video" as const,
    src: "/gallery/hero-track-mp4.mp4",
    poster: "/gallery/hero-track.png",
    eyebrow: "Dwarkadas J. Sanghvi College of Engineering · Mumbai",
    headline: "DJS Helios",
    subtitle: "Solar Electric Is The Future. We Engineer It On Track.",
    body: "India's student-driven Solar Electric Vehicle committee—turning photovoltaic engineering and undergraduate talent into national championship hardware.",
    ctaLabel: "Partner With Us",
    ctaHref: "/partners",
  },
  {
    type: "image" as const,
    src: "/archive/esvc-red-track-4k.jpg",
    eyebrow: "Proven National Track Record · Since 2015",
    headline: "Built To Compete",
    subtitle: "Dual National Champions to SEVC 2026 All India Rank 5.",
    body: "Every chassis, suspension arm, battery pack, and solar array is designed, welded, and endurance-tested inside our Mumbai workshop.",
    ctaLabel: "Explore Solar Editions",
    ctaHref: "/cars",
  },
  {
    type: "image" as const,
    src: "/hall-of-fame/timeline/2026.jpg",
    eyebrow: "Next Target · Road to 2027",
    headline: "SEVC 2027",
    subtitle: "Lighter Chassis. Sharper Aerodynamics. Higher Solar Yield.",
    body: "Six specialized student engineering divisions are advancing our next solar electric prototype for the 2027 national grid.",
    ctaLabel: "View Our Vision",
    ctaHref: "/about",
  },
];

export default function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-24 pb-20 border-b border-white/15"
    >
      {/* Dynamic Track Video / Slide Background */}
      {slide.type === "video" ? (
        <video
          key="hero-video"
          src={slide.src}
          poster={slide.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-label="DJS Helios solar electric vehicle driving on the race track"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        />
      ) : (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.headline}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover opacity-85 transition-opacity duration-500"
        />
      )}

      {/* Directional Motorsport Scrim (Dark Left Copy -> Open Bright Track Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/88 via-black/48 to-black/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black"
      />

      {/* Top-Right Halftone + Speed-Tick Chevron Accent (img 3 corner craft) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-5 sm:right-10 flex items-center gap-2 opacity-90"
      >
        <span className="h-6 w-20 halftone-dots" />
        <span className="h-4 w-20 speed-ticks" />
        <span className="h-4 w-8 bg-[#FACC15] slant-photo" />
      </div>

      {/* Left-Aligned Asymmetric Motorsport Hero Copy */}
      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-5 sm:px-7 text-left">
        <div className="max-w-[600px]">
          <p className="section-eyebrow italic text-[#FACC15] mb-3 animate-rise">
            {slide.eyebrow}
          </p>

          <h1
            className="display-xl italic uppercase text-[clamp(3.1rem,7vw,6.2rem)] leading-[0.94] text-white animate-rise"
            style={{
              textShadow: "0 12px 42px rgba(0,0,0,0.8)",
            }}
          >
            {slide.headline === "DJS Helios" ? (
              <>
                DJS <span className="text-[#FACC15]">Helios</span>
              </>
            ) : (
              <span className="text-white">{slide.headline}</span>
            )}
          </h1>

          <p
            className="mt-4 font-display italic text-[clamp(1.2rem,2.3vw,1.72rem)] font-bold leading-snug text-white"
            style={{ textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}
          >
            {slide.subtitle}
          </p>

          <p
            className="mt-4 max-w-[46ch] text-[15px] sm:text-[16px] leading-relaxed text-zinc-200"
            style={{ textShadow: "0 4px 16px rgba(0,0,0,0.8)" }}
          >
            {slide.body}
          </p>

          <div className="mt-8">
            <Link
              href={slide.ctaHref}
              className="btn-chamfer inline-flex items-center gap-2.5 bg-[#FACC15] hover:bg-[#EAB308] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-colors"
            >
              {slide.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Controls: 3-Bar Progress Center + < > Slide Buttons Right (img 3) */}
      <div className="absolute bottom-7 left-0 right-0 z-10 max-w-[1160px] mx-auto px-5 sm:px-7 flex items-center justify-between gap-4">
        <a
          href="#about-us"
          aria-label="Scroll down to About Us"
          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-[#FACC15] transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
        </a>

        {/* 3 Slide Indicator Bars */}
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.headline}
              type="button"
              aria-label={`Show hero slide ${idx + 1}: ${s.headline}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-1 transition-all cursor-pointer ${
                idx === slideIdx
                  ? "w-10 bg-white"
                  : "w-5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* < > Chamfered Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero highlight"
            className="btn-chamfer flex h-10 w-10 items-center justify-center bg-[#FACC15] hover:bg-[#EAB308] text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero highlight"
            className="btn-chamfer flex h-10 w-10 items-center justify-center bg-[#FACC15] hover:bg-[#EAB308] text-black transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
