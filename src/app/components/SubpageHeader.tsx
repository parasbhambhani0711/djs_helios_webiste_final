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
    <section className="w-full border-b border-[#1A2436] bg-[#080B11] pt-32 pb-20">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-[#64748B] hover:text-[#F5F7FA] transition-colors mb-10"
        >
          <span>←</span> Home
        </Link>

        <span className="label-caps text-[#E0A838] block mb-4">{label}</span>

        <h1 className="font-display text-[clamp(38px,5vw,64px)] font-bold leading-[1.04] text-[#F5F7FA] max-w-3xl">
          {title}
        </h1>

        <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.7] text-[#94A3B8]">
          {description}
        </p>
      </div>
    </section>
  );
}
