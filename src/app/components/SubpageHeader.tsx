import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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
    <section className="relative w-full overflow-hidden bg-black text-white pt-32 pb-16 border-b border-white/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#FACC15] via-white/25 to-transparent"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-7 text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-400 hover:text-[#FACC15] transition-colors mb-7"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="inline-block h-1.5 w-1.5 bg-[#FACC15]"
            aria-hidden="true"
          />
          <span className="section-eyebrow text-[#FACC15]">{label}</span>
        </div>

        <h1 className="display-xl text-[clamp(2.25rem,5vw,4rem)] text-white max-w-4xl">
          {title}
        </h1>

        <p className="mt-5 max-w-[64ch] text-[16px] leading-relaxed text-zinc-300">
          {description}
        </p>
      </div>
    </section>
  );
}
