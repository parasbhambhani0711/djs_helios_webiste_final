"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const links = [
    { label: "About", href: "/about" },
    { label: "Editions", href: "/cars" },
    { label: "Team", href: "/team" },
    { label: "Legacy", href: "/legacy-achievements" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Partners", href: "/partners" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#080B11]/95 border-b border-[#1A2436]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/helios-logo.jpg"
            alt="DJS Helios"
            width={30}
            height={30}
            className="rounded-[3px] object-cover"
          />
          <span className="font-display font-semibold text-[#F5F7FA] text-[15px] tracking-[0.04em] uppercase">
            DJS Helios
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[14px] transition-colors ${
                  active ? "text-[#F5F7FA] font-medium" : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/partners#inquiry"
            className="px-4 py-2 rounded-[4px] bg-[#E0A838] hover:bg-[#EBB952] text-[#080B11] font-medium text-[13px] transition-colors"
          >
            Partner with us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 border border-[#1A2436] flex items-center justify-center text-[#F5F7FA]"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#1A2436] bg-[#080B11] px-6 py-5 flex flex-col gap-3.5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] text-[#94A3B8] hover:text-[#F5F7FA]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
