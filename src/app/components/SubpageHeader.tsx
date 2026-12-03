"use client";

import Link from "next/link";
import StickyNav from "./StickyNav";

interface SubpageHeaderProps {
  label: string;
  title: string;
  highlight?: string;
  description: string;
}

export default function SubpageHeader({
  label,
  title,
  highlight,
  description,
}: SubpageHeaderProps) {
  return (
    <>
      <StickyNav />
      <section className="w-full border-b border-[#1B2A44] bg-[#070B14] pt-28 pb-16">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-16 text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#9AA9C0] hover:text-[#FFC933] transition-colors mb-8"
          >
            <span className="text-[#FFC933]">←</span> Back to Home
          </Link>

          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#FFC933]">
              {label}
            </span>
            <span className="w-10 h-[1px] bg-[#FFC933]" />
          </div>

          <h1 className="font-display text-[clamp(40px,5.2vw,68px)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
            {title}{" "}
            {highlight && <span className="text-[#FFC933]">{highlight}</span>}
          </h1>

          <p className="mt-5 max-w-[60ch] text-[18px] leading-[1.7] text-[#9AA9C0]">
            {description}
          </p>
        </div>
      </section>
    </>
  );
}
