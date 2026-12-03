"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const [useVideo, setUseVideo] = useState(true);

  const lines = [
    <span key="l1" className="block">
      Racing on{" "}
      <span className="bg-gradient-to-r from-[#FFC933] to-[#FF9F1C] bg-clip-text text-transparent">
        Solar
      </span>
    </span>,
    <span key="l2" className="block">
      Built to Endure.
    </span>,
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#070B14] border-b border-[#1B2A44]"
    >
      {/* Right-side bleeding track video or photo with lightweight radial gradient */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[60%] pointer-events-none">
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 70% 50%, rgba(255, 201, 51, 0.08), transparent 60%)",
          }}
          className="absolute inset-0"
        />
        {useVideo ? (
          <video
            src="/gallery/hero-track-mp4.mp4"
            poster="/gallery/hero-track.png"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center opacity-40 lg:opacity-75"
          />
        ) : (
          <Image
            src="/gallery/hero-track.png"
            alt="DJS Helios Solar Electric Race Car on Track"
            fill
            quality={95}
            priority
            className="object-cover object-center opacity-40 lg:opacity-75"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/85 lg:via-[#070B14]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/55" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 lg:px-16 pt-32 pb-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 text-left">
            <div className="inline-flex items-center gap-2.5 mb-7">
              <span className="w-2 h-2 rounded-full bg-[#2EE59D]" />
              <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
                00 / DJS HELIOS · MUMBAI
              </span>
            </div>

            <h1 className="font-display text-[clamp(52px,7.2vw,104px)] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              {lines.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.75,
                      delay: i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: "easeOut" }}
              className="mt-7 max-w-[60ch] text-[18px] leading-[1.7] text-[#9AA9C0]"
            >
              Student-engineered solar-electric race cars built for endurance, efficiency, and national championship tracks.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#sponsors"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-[12px] bg-[#FFC933] hover:bg-[#FFD966] text-[#070B14] font-semibold text-[15px] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Become a sponsor</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#vehicle"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-[12px] bg-transparent border border-[#1B2A44] hover:border-[#FFC933] text-white font-medium text-[15px] transition-colors duration-200"
              >
                Explore the vehicle
              </a>
              <button
                type="button"
                onClick={() => setUseVideo((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-4 rounded-[12px] bg-[#0E1626] border border-[#1B2A44] hover:border-[#FFC933] font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#9AA9C0] hover:text-white transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2EE59D]" />
                {useVideo ? "Switch to Photo" : "Play Track Video"}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom mono credit + SCROLL cue */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 lg:px-16 pb-8 flex items-end justify-between gap-4">
        <p className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#5E6E88]">
          Official solar EV committee · DJ Sanghvi College of Engineering
        </p>

        <a
          href="#about"
          className="hidden sm:flex flex-col items-center gap-2 text-[#5E6E88] hover:text-[#FFC933] transition-colors"
        >
          <span className="font-mono-label text-[11px] uppercase tracking-[0.18em]">
            SCROLL
          </span>
          <span className="w-[1px] h-7 bg-[#FFC933]/70" />
        </a>
      </div>
    </section>
  );
}
