"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const NAV_ROUTES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Legacy", href: "/legacy-achievements" },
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const isHomeActive = pathname === "/";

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
            className="inline-flex items-center gap-3 sm:gap-3.5 py-1 transition-opacity hover:opacity-90"
          >
            <span className="relative h-11 w-11 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/helios-icon.png"
                alt="DJS Helios solar car emblem"
                width={64}
                height={64}
                priority
                className="h-full w-full object-cover"
              />
            </span>

            <span className="font-display font-bold uppercase text-[19px] sm:text-[22px] tracking-[0.06em] leading-none">
              <span className="text-white">DJS</span>{" "}
              <span className="text-[#F2B84B]">Helios</span>
            </span>
          </Link>

          {/* Home Link + Explore Drawer Trigger */}
          <div className="flex items-center gap-5 sm:gap-7">
            <nav aria-label="Primary navigation">
              <Link
                href="/"
                aria-current={isHomeActive ? "page" : undefined}
                className={`relative py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
                  isHomeActive
                    ? "text-[#F2B84B]"
                    : "text-zinc-200/90 hover:text-[#F2B84B]"
                }`}
              >
                Home
                {isHomeActive && (
                  <motion.span
                    layoutId="nav-home-indicator"
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-[#F2B84B]"
                    transition={{ duration: 0.3, ease: EASE }}
                  />
                )}
              </Link>
            </nav>

            <button
              type="button"
              onClick={() =>
                setOpenedPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={drawerOpen}
              aria-controls="side-navigation-drawer"
              aria-label={drawerOpen ? "Close site index" : "Explore all pages"}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 hover:border-[#F2B84B]/75 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.15em] text-white hover:text-[#F8CC70] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] active:scale-[0.97] transition-all duration-200 cursor-pointer"
            >
              {/* Animated 2-Line Motorsport Trigger */}
              <span
                className="flex flex-col items-end justify-center gap-[4px] w-3.5 h-3"
                aria-hidden="true"
              >
                <span
                  className={`h-[1.5px] w-3.5 bg-white group-hover:bg-[#F2B84B] transition-all duration-300 ${
                    drawerOpen ? "translate-y-[2.75px] rotate-45 bg-[#F2B84B]" : ""
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[#F2B84B] transition-all duration-300 ${
                    drawerOpen
                      ? "w-3.5 -translate-y-[2.75px] -rotate-45"
                      : "w-2 group-hover:w-3.5"
                  }`}
                />
              </span>
              <span>Explore</span>
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Animated Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="nav-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex justify-end"
            onClick={() => setOpenedPath(null)}
          >
            <motion.aside
              key="nav-drawer-panel"
              id="side-navigation-drawer"
              aria-label="Website navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: EASE }}
              className="w-full max-w-sm h-full bg-black border-l border-white/15 px-7 py-7 flex flex-col justify-between shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <Link
                    href="/"
                    onClick={() => setOpenedPath(null)}
                    className="inline-flex items-center gap-3"
                  >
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
                  </Link>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setOpenedPath(null)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#F2B84B] hover:text-[#F2B84B] active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label="All website pages"
                  className="mt-6 flex flex-col gap-1"
                >
                  {NAV_ROUTES.map((item, idx) => {
                    const active = pathname === item.href;
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.06 + idx * 0.025,
                          ease: EASE,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpenedPath(null)}
                          aria-current={active ? "page" : undefined}
                          className={`group flex items-center justify-between px-4 py-3 text-[14px] font-semibold uppercase tracking-[0.08em] transition-all duration-200 ${
                            active
                              ? "bg-[#F2B84B]/10 text-[#F2B84B] border-l-2 border-[#F2B84B]"
                              : "text-zinc-300 hover:bg-white/5 hover:text-white hover:pl-5"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-display text-[11px] text-zinc-500 group-hover:text-[#F2B84B] transition-colors">
                              0{idx + 1}
                            </span>
                            {item.label}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, delay: 0.24, ease: EASE }}
                className="pt-6 border-t border-white/10 space-y-3 text-left"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#F2B84B] font-semibold">
                  Road to SEVC 2027
                </p>
                <p className="text-[13px] text-zinc-400 leading-relaxed">
                  Dwarkadas J. Sanghvi College of Engineering, Mumbai.
                </p>
                <Link
                  href="/partners"
                  onClick={() => setOpenedPath(null)}
                  className="inline-flex w-full justify-center rounded-full bg-gradient-to-b from-[#F9CE73] to-[#E5A328] hover:brightness-105 active:scale-[0.98] px-5 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-black transition-all"
                >
                  Partner With Us
                </Link>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}