"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Results", href: "/legacy-achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileOpen = openedPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const showSolidBar = scrolled || mobileOpen || pathname !== "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        showSolidBar
          ? "bg-[#070B12]/95 backdrop-blur-md border-b border-white/10"
          : "bg-[#070B12]/60 backdrop-blur-sm border-b border-white/5"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-7 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg py-1 pr-2 text-white hover:opacity-90 transition-opacity"
        >
          <Image
            src="/helios-logo.jpg"
            alt="DJS Helios logo"
            width={36}
            height={36}
            className="rounded-full object-cover border border-[#FBBF24]/50"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-[15px] tracking-[0.04em] uppercase">
              DJS Helios
            </span>
            <span className="text-[11px] font-medium text-[#FBBF24] tracking-[0.06em] uppercase">
              Solar Electric Vehicle Team
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[13px] font-medium tracking-[0.02em] py-1 transition-colors ${
                  active
                    ? "text-[#FBBF24] border-b-2 border-[#FBBF24]"
                    : "text-slate-200 hover:text-white"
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
            className={`hidden sm:inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${
              pathname === "/partners"
                ? "bg-white text-[#070B12]"
                : "bg-[#F59E0B] hover:bg-[#FBBF24] text-[#070B12]"
            }`}
          >
            Partner With Us
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenedPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#FBBF24] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 bg-[#070B12] px-6 py-6 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2.5 px-3 rounded-lg text-[15px] font-medium transition-colors ${
                  active
                    ? "bg-[#F59E0B]/15 text-[#FBBF24]"
                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/partners"
            className="mt-3 inline-flex justify-center rounded-full bg-[#F59E0B] px-5 py-3 text-[14px] font-semibold text-[#070B12]"
          >
            Partner With Us
          </Link>
        </nav>
      )}
    </header>
  );
}
