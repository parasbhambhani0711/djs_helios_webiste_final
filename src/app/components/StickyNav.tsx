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
    const onScroll = () => setScrolled(window.scrollY > 40);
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
    { label: "Subsystems", href: "/#subsystems" },
    { label: "Team", href: "/team" },
    { label: "Results", href: "/legacy-achievements" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Partners", href: "/partners" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#191933]/95 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/helios-logo.jpg"
            alt="DJS Helios"
            width={34}
            height={34}
            className="rounded-full object-cover border border-white/20"
          />
          <span className="font-display font-bold text-white text-[15px] tracking-[0.04em] uppercase">
            DJS Helios
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono-hud text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active ? "text-[#E08A1E]" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/partners"
            className="hidden sm:block rounded-full bg-[#E08A1E] hover:bg-[#C97510] px-5 py-2.5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Partner With Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#191933] px-6 py-5 flex flex-col gap-3.5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-white/80 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/partners"
            className="mt-2 rounded-full bg-[#E08A1E] px-5 py-2.5 text-center text-[13px] font-semibold text-white"
          >
            Partner With Us
          </Link>
        </div>
      )}
    </header>
  );
}
