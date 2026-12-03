"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const SIDE_LINKS = [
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
      {/* Ultra-Clean Top Header: Logo Only on Left, Partner CTA + Side Drawer Trigger on Right */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-[#06090F]/90 backdrop-blur-md border-b border-white/10"
            : "bg-gradient-to-b from-[#06090F]/80 to-transparent"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="DJS Helios Home"
            className="inline-flex items-center py-1 transition-opacity hover:opacity-90"
          >
            <Image
              src="/helios-logo.png"
              alt="DJS Helios Solar Electric Vehicle Team"
              width={154}
              height={68}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/partners"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-5 py-2.5 text-[13px] font-bold text-[#06090F] transition-colors"
            >
              Partner With Us
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenedPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={drawerOpen}
              aria-controls="side-navigation-drawer"
              aria-label={drawerOpen ? "Close navigation menu" : "Open side navigation menu"}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0C121E]/85 hover:border-[#FBBF24] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors cursor-pointer"
            >
              <Menu className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slim Desktop Side Navigation Rail (Links Shifted to the Right Edge) */}
      <nav
        aria-label="Side route navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5 rounded-2xl border border-white/10 bg-[#0C121E]/85 backdrop-blur-md px-3 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
      >
        {SIDE_LINKS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                active
                  ? "text-[#FBBF24] bg-white/5"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  active
                    ? "bg-[#FBBF24]"
                    : "bg-slate-600 group-hover:bg-[#34D399]"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      {/* Slide-Out Full Side Navigation Drawer (All Screen Sizes) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[#06090F]/75 backdrop-blur-sm flex justify-end"
          onClick={() => setOpenedPath(null)}
        >
          <aside
            id="side-navigation-drawer"
            aria-label="Side navigation panel"
            className="w-full max-w-sm h-full bg-[#0C121E] border-l border-white/15 px-7 py-7 flex flex-col justify-between shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Image
                  src="/helios-logo.png"
                  alt="DJS Helios"
                  width={130}
                  height={56}
                  className="h-10 w-auto object-contain"
                />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpenedPath(null)}
                  aria-label="Close side navigation"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FBBF24] hover:text-[#FBBF24] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="All website pages" className="mt-6 flex flex-col gap-1.5">
                {SIDE_LINKS.map((item, idx) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                        active
                          ? "bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/30"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-display text-[11px] text-slate-400">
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
              <p className="text-[12px] uppercase tracking-[0.12em] text-[#34D399] font-semibold">
                Road to SEVC 2027
              </p>
              <p className="text-[13px] text-slate-300 leading-relaxed">
                Dwarkadas J. Sanghvi College of Engineering, Mumbai.
              </p>
              <Link
                href="/partners"
                className="inline-flex w-full justify-center rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-5 py-3 text-[14px] font-bold text-[#06090F] transition-colors"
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
