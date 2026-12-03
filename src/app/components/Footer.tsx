"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const socials = [
    { name: "Instagram", href: "https://www.instagram.com/djs_helios/" },
    { name: "LinkedIn", href: "https://linkedin.com/company/djs-helios" },
    { name: "X", href: "https://x.com/djs_helios" },
    { name: "Facebook", href: "https://www.facebook.com/DJSHelios/" },
  ];

  return (
    <footer className="bg-[#0f0f22] text-white/75 py-14 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 text-left">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/helios-logo.jpg"
              alt="DJS Helios"
              width={30}
              height={30}
              className="rounded-full object-cover border border-white/20"
            />
            <span className="font-display font-bold text-white text-[15px] tracking-[0.04em] uppercase">
              DJS Helios
            </span>
          </Link>
          <p className="font-mono-hud text-[11px] uppercase tracking-[0.12em] text-white/55">
            Dwarkadas J. Sanghvi College of Engineering · Mumbai · Go Green, Go Solar
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px]">
          <a
            href="mailto:djshelios@gmail.com"
            className="text-[#E08A1E] hover:underline font-medium"
          >
            djshelios@gmail.com
          </a>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-hud text-[11px] uppercase tracking-[0.12em] text-white/60 hover:text-white transition-colors"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
