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
    <section className="relative w-full overflow-hidden text-white pt-32 pb-16 border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#F59E0B]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#F59E0B] via-[#34D399] to-transparent"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-7 text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 hover:text-[#FBBF24] transition-colors mb-7"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#34D399]"
            aria-hidden="true"
          />
          <span className="section-eyebrow text-[#FBBF24]">{label}</span>
        </div>

        <h1 className="display-xl text-[clamp(2.25rem,5vw,4rem)] text-white max-w-4xl">
          {title}
        </h1>

        <p className="mt-5 max-w-[64ch] text-[17px] leading-relaxed text-slate-300">
          {description}
        </p>
      </div>
    </section>
  );
}
