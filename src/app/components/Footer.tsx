import Link from "next/link";
import Image from "next/image";
import { SITE_META } from "@/data/helios";

const FOOTER_ROUTES = [
  { label: "About", href: "/about" },
  { label: "Solar Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Achievements", href: "/legacy-achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-white/15">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-7 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/helios-icon.png"
                alt="DJS Helios solar car emblem"
                width={44}
                height={42}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display italic font-bold uppercase text-[19px] tracking-[0.04em]">
                <span className="text-white">DJS</span>{" "}
                <span className="text-[#FACC15]">Helios</span>
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-zinc-400 max-w-md">
              Official student-run solar electric vehicle team of{" "}
              {SITE_META.college}, {SITE_META.city}. Designing, fabricating, and
              racing zero-emission solar cars since {SITE_META.founded}.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="section-eyebrow text-[#FACC15] mb-4">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-zinc-300 hover:text-[#FACC15] transition-colors"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="section-eyebrow text-[#FACC15]">
              Workshop &amp; Contact
            </h2>
            <p className="text-[14px] leading-relaxed text-zinc-400">
              {SITE_META.address}
            </p>
            <p>
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-[14px] font-semibold text-white hover:text-[#FACC15] transition-colors"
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
                  className="text-[13px] font-medium text-zinc-300 hover:text-[#FACC15] transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-zinc-500">
          <p>
            DJS Helios · {SITE_META.college}, {SITE_META.city}
          </p>
          <p className="text-zinc-300 font-medium">
            Solar Electric Is The Future · Engineered Since {SITE_META.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
