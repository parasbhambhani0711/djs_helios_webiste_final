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
    <footer className="bg-[#080B11] border-t border-[#1A2436] text-[#94A3B8] py-16">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 text-left">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/helios-logo.jpg"
              alt="DJS Helios"
              width={28}
              height={28}
              className="rounded-[3px] object-cover"
            />
            <span className="font-display font-semibold text-[#F5F7FA] text-[15px] tracking-[0.04em] uppercase">
              DJS Helios
            </span>
          </Link>
          <p className="text-[14px] text-[#64748B] max-w-md">
            Official Solar Electric Vehicle Team · Dwarkadas J. Sanghvi College of Engineering, Mumbai
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px]">
          <a
            href="mailto:djshelios@gmail.com"
            className="text-[#F5F7FA] hover:text-[#E0A838] transition-colors"
          >
            djshelios@gmail.com
          </a>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#64748B] hover:text-[#F5F7FA] transition-colors"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
