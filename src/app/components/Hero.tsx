"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#070B12] border-b border-[#1C2A42]">
      {/* Video + Warm Solar & Emerald Ambient Depth */}
      <div className="absolute inset-0 pointer-events-none">
        <video
          src="/gallery/hero-track-mp4.mp4"
          poster="/gallery/hero-track.png"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          style={{
            background:
              "radial-gradient(circle at 78% 38%, rgba(245, 184, 46, 0.14), transparent 52%), radial-gradient(circle at 18% 80%, rgba(36, 201, 141, 0.10), transparent 48%)",
          }}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B12] via-[#070B12]/80 to-[#070B12]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-transparent to-[#070B12]/65" />
      </div>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 lg:px-16 pt-36 pb-12 my-auto">
        <div className="max-w-3xl text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-[#24C98D]" />
            <span className="label-caps text-[#24C98D]">
              Official Solar Electric Vehicle Team · DJ Sanghvi College of Engineering
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(48px,6.6vw,92px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F8FAFC]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Built by students.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#F5B82E]"
              >
                Powered by the sun.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[54ch] text-[17px] md:text-[18px] leading-[1.7] text-[#9BA9BE]"
          >
            DJS Helios designs, fabricates, and races solar-electric vehicles in Mumbai—competing at national solar championships across India since 2015.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/partners"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[6px] bg-[#F5B82E] hover:bg-[#F8CA5C] text-[#070B12] font-semibold text-[14px] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Partner with us</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/cars"
              className="px-7 py-3.5 rounded-[6px] bg-[#101929]/70 border border-[#1C2A42] hover:border-[#F5B82E] text-[#F8FAFC] font-medium text-[14px] transition-colors"
            >
              Explore editions
            </Link>
            <a
              href="#gallery"
              className="px-5 py-3.5 text-[14px] font-medium text-[#9BA9BE] hover:text-[#F8FAFC] transition-colors"
            >
              Track gallery ↓
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6 lg:px-16 pb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="label-caps text-[#64748B]">
          Student-run · Non-profit · Est. 2015 · Mumbai (19.11°N, 72.84°E)
        </p>
        <span className="hidden sm:inline-block label-caps text-[#24C98D]">
          Go Green · Go Solar
        </span>
      </div>
    </section>
  );
}
