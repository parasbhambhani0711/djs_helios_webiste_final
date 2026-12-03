"use client";

import Link from "next/link";

interface SubpageHeaderProps {
  label: string;
  title: string;
  description: string;
}

export default function SubpageHeader({
  label,
  title,
  description,
}: SubpageHeaderProps) {
  return (
    <section
      className="w-full text-white pt-32 pb-20 border-b border-white/10"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 8%, #2b6cb0 0%, #1c4a7d 45%, #191933 88%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-hud text-[11px] uppercase tracking-[0.14em] text-white/70 hover:text-white transition-colors mb-8"
        >
          <span>←</span> Back to Home
        </Link>

        <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] mb-3">
          {label}
        </div>

        <h1 className="display-xl text-[clamp(2.4rem,5.4vw,4.4rem)] text-white max-w-3xl">
          {title}
        </h1>

        <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-white/80">
          {description}
        </p>
      </div>
    </section>
  );
}
