import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#f5f1e8] flex items-center">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-24 lg:py-36 text-left w-full">
        <span className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[#E08A1E] block mb-4">
          404
        </span>
        <h1 className="display-xl text-[clamp(2.4rem,5vw,4.2rem)] text-[#191933] max-w-2xl">
          This road doesn&apos;t go anywhere.
        </h1>
        <p className="mt-5 text-[17px] leading-[1.7] text-[#191933]/70 max-w-[50ch]">
          The page you wanted isn&apos;t here, but the car is still on track.
        </p>
        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-7 py-3.5 text-white font-semibold text-[14px] transition-colors"
          >
            Back to home →
          </Link>
        </div>
      </div>
    </div>
  );
}
