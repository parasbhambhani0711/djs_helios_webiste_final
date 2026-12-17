"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroMediaItem {
  src: string;
  poster?: string;
  label: string;
  objectPos: string;
}

const HERO_MEDIA: HeroMediaItem[] = [
  {
    src: "/gallery/hero-track-mp4.mp4",
    poster: "/gallery/hero-track-poster.jpg",
    label: "DJS Helios solar electric vehicle racing on track",
    objectPos: "object-center",
  },
  {
    src: "/gallery/campus-car-run.mp4",
    label: "DJS Helios solar car dynamic run",
    objectPos: "object-[50%_20%]",
  },
];

const HERO_TITLE_WORDS = [
  {
    word: "DJS",
    accent: false,
    letters: [
      { char: "D", delayMs: 180 },
      { char: "J", delayMs: 280 },
      { char: "S", delayMs: 380 },
    ],
  },
  {
    word: "Helios",
    accent: true,
    letters: [
      { char: "H", delayMs: 540 },
      { char: "e", delayMs: 630 },
      { char: "l", delayMs: 720 },
      { char: "i", delayMs: 810 },
      { char: "o", delayMs: 900 },
      { char: "s", delayMs: 990 },
    ],
  },
];

const BTN_CHAMFER =
  "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)";

const CROSSFADE_MS = 1000;

export default function Hero() {
  const [mediaIdx, setMediaIdx] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitioningRef = useRef(false);
  const prevMediaIdxRef = useRef<number | null>(null);

  useEffect(() => {
    transitioningRef.current = false;
    const activeVideo = videoRefs.current[mediaIdx];
    if (!activeVideo) return;

    const isSlideChange =
      prevMediaIdxRef.current !== null && prevMediaIdxRef.current !== mediaIdx;
    prevMediaIdxRef.current = mediaIdx;

    if (isSlideChange && activeVideo.readyState >= 1) {
      activeVideo.currentTime = 0;
    }

    activeVideo.play().catch(() => {
      // Safely ignore if browser autoplay is temporarily deferred
    });

    const resetTimer = setTimeout(() => {
      videoRefs.current.forEach((video, idx) => {
        if (video && idx !== mediaIdx) {
          video.pause();
          if (video.readyState >= 1) {
            video.currentTime = 0;
          }
        }
      });
    }, CROSSFADE_MS + 100);

    return () => clearTimeout(resetTimer);
  }, [mediaIdx]);

  const triggerNextVideo = (idx: number) => {
    if (idx !== mediaIdx || transitioningRef.current) return;
    transitioningRef.current = true;
    setMediaIdx((prev) => (prev + 1) % HERO_MEDIA.length);
  };

  const handleTimeUpdate = (idx: number, video: HTMLVideoElement) => {
    if (
      idx === mediaIdx &&
      !transitioningRef.current &&
      Number.isFinite(video.duration) &&
      video.duration > 2 &&
      video.duration - video.currentTime <= 0.9
    ) {
      triggerNextVideo(idx);
    }
  };

  return (
    <section
      id="hero"
      aria-label="DJS Helios Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black pt-28 pb-20 border-b border-white/15"
    >
      {/* Scoped Keyframes for Buoyant Bottom-to-Top Letter Float */}
      <style>{`
        @keyframes heliosLetterFloat {
          0% {
            opacity: 0;
            transform: translate3d(0, 96px, 0) scale(0.92);
            filter: blur(6px);
          }
          65% {
            opacity: 1;
            filter: blur(0px);
          }
          82% {
            transform: translate3d(0, -5px, 0) scale(1.01);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0px);
          }
        }

        @keyframes heliosSoftRise {
          0% {
            opacity: 0;
            transform: translate3d(0, 32px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .helios-letter-float {
          opacity: 0;
          will-change: transform, opacity, filter;
          animation: heliosLetterFloat 1400ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .helios-soft-rise {
          opacity: 0;
          will-change: transform, opacity;
          animation: heliosSoftRise 1100ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .helios-letter-float,
          .helios-soft-rise {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            animation: none !important;
          }
        }
      `}</style>

      {/* Sequential Auto-Playing Background Video Reels */}
      {HERO_MEDIA.map((media, idx) => {
        const isActive = idx === mediaIdx;
        return (
          <video
            key={media.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={media.src}
            poster={media.poster}
            autoPlay={idx === 0}
            muted
            playsInline
            preload="auto"
            aria-label={media.label}
            aria-hidden={!isActive}
            onTimeUpdate={(e) => handleTimeUpdate(idx, e.currentTarget)}
            onEnded={() => triggerNextVideo(idx)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${media.objectPos} transition-[opacity,transform] duration-1000 ease-in-out will-change-[opacity,transform] ${
              isActive ? "opacity-95 scale-100" : "opacity-0 scale-[1.03]"
            }`}
          />
        );
      })}

      {/* Linear Top & Bottom Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/95"
      />

      {/* Centered Architectural Typography */}
      <div className="relative z-10 max-w-[960px] w-full mx-auto px-5 sm:px-7 text-center">
        {/* Clean Architectural Eyebrow */}
        <div
          style={{ animationDelay: "80ms" }}
          className="helios-soft-rise mb-5 flex items-center justify-center gap-3.5"
        >
          <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
          <p
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}
            className="font-display text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-[#F2B84B]"
          >
            Solar Electric Vehicle Team · Est. 2015
          </p>
          <span className="h-[2px] w-7 bg-[#F2B84B]" aria-hidden="true" />
        </div>

        {/* Bottom-to-Top Floating Letter Title */}
        <h1
          aria-label="DJS Helios"
          className="display-xl uppercase text-[clamp(3.3rem,8.4vw,6.8rem)] leading-[0.95] text-white flex flex-wrap items-center justify-center gap-x-[0.28em]"
          style={{
            textShadow:
              "0 6px 28px rgba(0,0,0,0.95), 0 2px 10px rgba(0,0,0,0.95)",
          }}
        >
          {HERO_TITLE_WORDS.map((group) => (
            <span
              key={group.word}
              aria-hidden="true"
              className={`inline-flex whitespace-nowrap ${
                group.accent ? "text-[#F2B84B]" : "text-white"
              }`}
            >
              {group.letters.map((item, idx) => (
                <span
                  key={`${group.word}-${idx}`}
                  style={{ animationDelay: `${item.delayMs}ms` }}
                  className="helios-letter-float inline-block"
                >
                  {item.char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Bold "GO GREEN · GO SOLAR" Motorsport Statement */}
        <div
          style={{ animationDelay: "1120ms" }}
          className="helios-soft-rise mt-6 flex items-center justify-center gap-4 sm:gap-6"
        >
          <span
            aria-hidden="true"
            className="hidden sm:block h-[2px] w-14 md:w-20 bg-gradient-to-r from-transparent to-emerald-400"
          />

          <p
            style={{
              textShadow:
                "0 4px 18px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,0.98)",
            }}
            className="font-display uppercase text-[15px] sm:text-[19px] md:text-[21px] font-extrabold tracking-[0.28em] leading-none flex items-center justify-center gap-3.5 sm:gap-5"
          >
            <span className="text-emerald-300">Go Green</span>
            <span className="text-white/50 font-normal" aria-hidden="true">
              ·
            </span>
            <span className="text-[#F2B84B]">Go Solar</span>
          </p>

          <span
            aria-hidden="true"
            className="hidden sm:block h-[2px] w-14 md:w-20 bg-gradient-to-l from-transparent to-[#F2B84B]"
          />
        </div>

        {/* Crisp Motorsport Sub-Tagline */}
        <p
          style={{
            textShadow:
              "0 2px 12px rgba(0,0,0,1), 0 0 26px rgba(0,0,0,0.95)",
            animationDelay: "1300ms",
          }}
          className="helios-soft-rise mt-5 mx-auto max-w-none text-[15px] sm:text-[17px] font-medium leading-relaxed text-zinc-100 md:whitespace-nowrap"
        >
          Mumbai&rsquo;s pioneering student solar racing team — engineering
          championship EVs from scratch.
        </p>

        {/* Chamfered Motorsport CTAs */}
        <div
          style={{ animationDelay: "1500ms" }}
          className="helios-soft-rise mt-11 sm:mt-13 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/partners"
            style={{ clipPath: BTN_CHAMFER }}
            className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#F2B84B] hover:bg-[#DFA232] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-black active:scale-[0.98] transition-all duration-200"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10">Partner With Us</span>
            <ArrowRight
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/cars"
            style={{ clipPath: BTN_CHAMFER }}
            className="group inline-flex p-[1px] bg-white/35 hover:bg-[#F2B84B] active:scale-[0.98] transition-colors duration-200"
          >
            <span
              style={{ clipPath: BTN_CHAMFER }}
              className="inline-flex items-center gap-3 bg-black/80 group-hover:bg-zinc-950 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#F2B84B] transition-colors duration-200"
            >
              <span>View Solar Cars</span>
              <ArrowRight
                className="h-4 w-4 text-[#F2B84B] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}