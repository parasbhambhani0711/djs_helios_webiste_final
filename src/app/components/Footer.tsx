import Link from "next/link";
import Image from "next/image";
import { SITE_META } from "@/data/helios";

const FOOTER_ROUTES = [
  { label: "About", href: "/about" },
  { label: "Solar Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Competition Results", href: "/legacy-achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#070B12] text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/helios-logo.jpg"
                alt="DJS Helios emblem"
                width={38}
                height={38}
                className="rounded-full object-cover border border-[#FBBF24]/40"
              />
              <div>
                <span className="font-display font-bold text-white text-[16px] tracking-[0.04em] uppercase block">
                  {SITE_META.teamName}
                </span>
                <span className="text-[12px] text-[#FBBF24] font-medium uppercase tracking-[0.08em]">
                  {SITE_META.tagline} · Go Green, Go Solar
                </span>
              </div>
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-300 max-w-md">
              Official student-run solar electric vehicle team of{" "}
              {SITE_META.college}, {SITE_META.city}. Designing, building, and
              racing clean zero-emission prototypes since {SITE_META.founded}.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FBBF24] mb-4">
              Explore
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FBBF24]">
              Connect
            </h2>
            <p className="text-[14px] leading-relaxed text-slate-300">
              {SITE_META.address}
            </p>
            <p>
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-[14px] font-semibold text-[#FBBF24] hover:underline"
              >
                {SITE_META.email}
              </a>
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              {SITE_META.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`DJS Helios on ${s.name} (opens in new tab)`}
                  className="text-[13px] font-medium text-slate-300 hover:text-[#34D399] transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>
            DJS Helios · {SITE_META.college}, {SITE_META.city}
          </p>
          <p className="text-[#34D399] font-medium">
            100% Solar Electric · Student-Engineered Since {SITE_META.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
