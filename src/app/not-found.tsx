import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#080B11] flex items-center">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 py-24 lg:py-36 text-left w-full">
        <span className="label-caps text-[#E0A838] block mb-4">404</span>
        <h1 className="font-display text-[clamp(38px,5vw,64px)] font-bold leading-[1.04] text-[#F5F7FA] max-w-2xl">
          This road doesn&apos;t go anywhere.
        </h1>
        <p className="mt-5 text-[17px] leading-[1.7] text-[#94A3B8] max-w-[50ch]">
          The page you wanted isn&apos;t here, but the car is still on track.
        </p>
        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[4px] bg-[#E0A838] hover:bg-[#EBB952] text-[#080B11] font-medium text-[14px] transition-colors"
          >
            Back to home →
          </Link>
        </div>
      </div>
    </div>
  );
}
