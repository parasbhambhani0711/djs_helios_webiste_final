"use client";

import Link from "next/link";

export default function BackToHome() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 pt-8 pb-2">
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#0E1626] hover:bg-[#131E33] border border-[#1B2A44] hover:border-[#FFC933]/60 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors"
      >
        <span className="text-[#FFC933]">←</span>
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
