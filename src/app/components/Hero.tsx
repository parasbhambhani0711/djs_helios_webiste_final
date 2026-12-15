"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

const CROSSFADE_MS = 1000;

export default function Hero() {
  const [mediaIdx, setMediaIdx] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitioningRef = useRef(false);

  useEffect(() => {
    transitioningRef.current = false;
    const activeVideo = videoRefs.current[mediaIdx];
    if (!activeVideo) return;

    activeVideo.currentTime = 0;
    activeVideo.play().catch(() => {
      // Safely ignore if browser autoplay is temporarily deferred
    });

    const resetTimer = setTimeout(() => {
      videoRefs.current.forEach((video, idx) => {
        if (video && idx !== mediaIdx) {
          video.pause();
          video.currentTime = 0;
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

      {/* Sequential Auto-Playing Background Video Reels (Crisp & Undulled) */}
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

      {/* Light Edge & Bottom Transition Scrims (Keeps Video Vivid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.36)_0%,rgba(0,0,0,0.14)_56%,rgba(0,0,0,0.58)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90"
      />

      {/* Centered Clean Designer Typography */}
      <div className="relative z-10 max-w-[960px] w-full mx-auto px-5 sm:px-7 text-center">
        {/* Frosted Eyebrow Pill */}
        <div
          style={{ animationDelay: "80ms" }}
          className="helios-soft-rise mb-5 flex justify-center"
        >
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#F2B84B]/45 bg-black/65 backdrop-blur-md px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2B84B] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2B84B]" />
            <span>Solar Electric Vehicle Team · Est. 2015</span>
          </p>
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

        {/* "Go Green Go Solar" Tagline */}
        <div
          style={{ animationDelay: "1120ms" }}
          className="helios-soft-rise mt-5 flex items-center justify-center gap-3 sm:gap-4"
        >
          <span
            aria-hidden="true"
            className="hidden sm:block h-[1px] w-14 bg-gradient-to-r from-transparent to-emerald-400/80"
          />

          <p className="inline-flex items-center gap-2.5 sm:gap-3 rounded-full border border-white/25 bg-black/65 backdrop-blur-md px-5 py-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.22em] shadow-[0_10px_30px_rgba(0,0,0,0.75)]">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              Go Green
            </span>
            <span className="text-white/40" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#F2B84B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2B84B] shadow-[0_0_8px_rgba(242,184,75,0.9)]" />
              Go Solar
            </span>
          </p>

          <span
            aria-hidden="true"
            className="hidden sm:block h-[1px] w-14 bg-gradient-to-l from-transparent to-[#F2B84B]/80"
          />
        </div>

        {/* High-Visibility Description */}
        <p
          style={{
            textShadow:
              "0 2px 12px rgba(0,0,0,1), 0 0 26px rgba(0,0,0,0.95)",
            animationDelay: "1300ms",
          }}
          className="helios-soft-rise mt-5 mx-auto max-w-[48ch] text-[15px] sm:text-[17px] font-medium leading-relaxed text-white"
        >
          Student-built solar race cars at Dwarkadas J. Sanghvi College of
          Engineering—from workshop welds to national titles.
        </p>

        {/* Tactile Pill CTAs Shifted Lower */}
        <div
          style={{ animationDelay: "1500ms" }}
          className="helios-soft-rise mt-12 sm:mt-14 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/partners"
            className="group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full bg-gradient-to-b from-[#F9CE73] to-[#E5A328] pl-6 pr-2.5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A0D12] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_28px_-6px_rgba(242,184,75,0.42)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_14px_34px_-4px_rgba(242,184,75,0.62)] hover:brightness-105 active:scale-[0.98] transition-all duration-300"
          >
            {/* Subtle Diagonal Sheen on Hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative z-10">Partner With Us</span>
            <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/15 text-[#0A0D12] group-hover:bg-[#0A0D12] group-hover:text-[#F2B84B] transition-colors duration-300">
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>

          <Link
            href="/cars"
            className="group inline-flex items-center gap-3.5 rounded-full border border-white/30 hover:border-[#F2B84B]/70 bg-black/60 hover:bg-black/75 backdrop-blur-md pl-6 pr-2.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white hover:text-[#F8CC70] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_26px_-8px_rgba(0,0,0,0.75)] active:scale-[0.98] transition-all duration-300"
          >
            <span>View Solar Cars</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[#F2B84B] group-hover:bg-[#F2B84B] group-hover:text-[#0A0D12] transition-colors duration-300">
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}