"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "/#about" },
    { label: "Vehicle", href: "/#vehicle" },
    { label: "Subteams", href: "/#subteams" },
    { label: "Timeline", href: "/#timeline" },
    { label: "Sponsors", href: "/#sponsors" },
  ];

  return (
    <header
      className={`fixed top-[3px] left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#070B14]/95 border-b border-[#1B2A44]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/helios-logo.jpg"
            alt="DJS Helios Logo"
            width={32}
            height={32}
            className="rounded-[8px] object-cover"
          />
          <span className="font-display font-bold text-white text-[15px] tracking-[-0.02em]">
            DJS <span className="text-[#FFC933]">HELIOS</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#9AA9C0] hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/partners"
          className="px-4 py-2 rounded-[10px] bg-[#FFC933] hover:bg-[#FFD966] text-[#070B14] font-semibold text-[13px] transition-colors"
        >
          Sponsor us
        </Link>
      </div>
    </header>
  );
}
