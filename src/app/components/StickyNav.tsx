"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowUpRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Results", href: "/legacy-achievements" },
  { label: "Partners", href: "/partners" },
];

const NAV_ROUTES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Results", href: "/legacy-achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const pathname = usePathname();
  const drawerOpen = openedPath === pathname;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-black/90 backdrop-blur-md border-b border-white/10"
            : "bg-gradient-to-b from-black/75 to-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="DJS Helios Home"
            className="inline-flex items-center gap-3.5 py-1 transition-opacity hover:opacity-90"
          >
            <span className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/helios-icon.png"
                alt="DJS Helios solar car emblem"
                width={64}
                height={64}
                priority
                className="h-full w-full object-cover"
              />
            </span>

            <span className="font-display font-bold uppercase text-[20px] sm:text-[22px] tracking-[0.06em] leading-none">
              <span className="text-white">DJS</span>{" "}
              <span className="text-[#F2B84B]">Helios</span>
            </span>
          </Link>

          {/* Desktop Quick-Links + Explore Drawer Trigger */}
          <div className="flex items-center gap-6 lg:gap-8">
            <nav
              aria-label="Primary sections"
              className="hidden md:flex items-center gap-5 lg:gap-7"
            >
              {QUICK_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1 text-[11.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
                      active
                        ? "text-[#F2B84B]"
                        : "text-zinc-200/90 hover:text-[#F2B84B]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-[#F2B84B]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() =>
                setOpenedPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={drawerOpen}
              aria-controls="side-navigation-drawer"
              aria-label={drawerOpen ? "Close site index" : "Explore all pages"}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 hover:border-[#F2B84B]/75 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.15em] text-white hover:text-[#F8CC70] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              {/* Asymmetric 2-Line Motorsport Trigger */}
              <span className="flex flex-col items-end gap-[4px]" aria-hidden="true">
                <span className="h-[1.5px] w-3.5 bg-white group-hover:bg-[#F2B84B] transition-colors" />
                <span className="h-[1.5px] w-2 bg-[#F2B84B] group-hover:w-3.5 transition-all duration-200" />
              </span>
              <span>Explore</span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={() => setOpenedPath(null)}
        >
          <aside
            id="side-navigation-drawer"
            aria-label="Website navigation menu"
            className="w-full max-w-sm h-full bg-black border-l border-white/15 px-7 py-7 flex flex-col justify-between shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="inline-flex items-center gap-3">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src="/helios-icon.png"
                      alt="DJS Helios"
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="font-display font-bold uppercase text-[18px] tracking-[0.06em]">
                    <span className="text-white">DJS</span>{" "}
                    <span className="text-[#F2B84B]">Helios</span>
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpenedPath(null)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#F2B84B] hover:text-[#F2B84B] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="All website pages" className="mt-6 flex flex-col gap-1">
                {NAV_ROUTES.map((item, idx) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 text-[14px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? "bg-[#F2B84B]/10 text-[#F2B84B] border-l-2 border-[#F2B84B]"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-display text-[11px] text-zinc-500">
                          0{idx + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 text-left">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#F2B84B] font-semibold">
                Road to SEVC 2027
              </p>
              <p className="text-[13px] text-zinc-400 leading-relaxed">
                Dwarkadas J. Sanghvi College of Engineering, Mumbai.
              </p>
              <Link
                href="/partners"
                className="inline-flex w-full justify-center rounded-full bg-gradient-to-b from-[#F9CE73] to-[#E5A328] hover:brightness-105 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}