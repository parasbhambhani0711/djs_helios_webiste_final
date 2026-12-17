import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SubpageHeaderProps {
  label: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export default function SubpageHeader({
  label,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
}: SubpageHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden text-white pt-20 pb-16 border-b border-white/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] solar-horizon-line"
      />

      {/* Separate left-aligned navigation rail (outside max-w-[1200px]) */}
      <div className="relative w-full px-5 sm:px-8 lg:px-10 pt-6 pb-2">
        <Link
          href={backHref}
          scroll={!backHref.includes("#")}
          className="btn-chamfer group inline-flex p-[1px] bg-[#F2B84B]/55 hover:bg-[#F2B84B] focus-visible:outline-none focus-visible:bg-[#F2B84B] transition-colors duration-200"
        >
          <span className="btn-chamfer inline-flex items-center gap-2.5 bg-zinc-950 group-hover:bg-[#F2B84B] group-focus-visible:bg-[#F2B84B] px-4 py-2 text-[11.5px] font-display font-bold uppercase tracking-[0.14em] text-zinc-100 group-hover:text-black group-focus-visible:text-black transition-colors duration-200">
            <span className="flex h-5 w-5 items-center justify-center bg-[#F2B84B]/15 text-[#F2B84B] group-hover:bg-black/15 group-hover:text-black group-focus-visible:bg-black/15 group-focus-visible:text-black transition-colors">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span>{backLabel}</span>
          </span>
        </Link>
      </div>

      {/* Centered page header content */}
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-7 pt-6 text-left">
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="inline-block h-1.5 w-1.5 bg-[#F2B84B]"
            aria-hidden="true"
          />
          <span className="section-eyebrow text-[#F2B84B]">{label}</span>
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