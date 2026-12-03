import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#F7F6F2] text-[#0B121E] flex items-center pt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-32 text-left w-full">
        <span className="section-eyebrow text-[#B45309] block mb-3">
          404 · Page Not Found
        </span>
        <h1 className="display-xl text-[clamp(2.2rem,5vw,4rem)] text-[#0B121E] max-w-2xl">
          This route isn&apos;t on our circuit.
        </h1>
        <p className="mt-4 text-[17px] leading-[1.7] text-[#475569] max-w-[50ch]">
          The page you requested does not exist, or may have moved to a dedicated
          section.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#070B12] hover:bg-[#0E1624] px-7 py-3.5 text-white font-semibold text-[14px] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
