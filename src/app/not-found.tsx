import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-black text-white flex items-center pt-20">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-24 lg:py-32 text-left w-full">
        <span className="section-eyebrow text-[#FACC15] block mb-3">
          404 · Page Not Found
        </span>
        <h1 className="display-xl text-[clamp(2.2rem,5vw,4rem)] text-white max-w-2xl">
          This route isn&apos;t on our circuit.
        </h1>
        <p className="mt-4 text-[17px] leading-[1.7] text-zinc-400 max-w-[50ch]">
          The page you requested does not exist, or may have moved.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] px-7 py-3.5 text-black font-bold text-[12px] uppercase tracking-[0.12em] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
