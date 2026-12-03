"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Cars", href: "/cars" },
    { name: "Team", href: "/team" },
    { name: "Partners", href: "/partners" },
    { name: "Legacy & Achievements", href: "/legacy-achievements" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 py-3 md:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10 shadow-2xl transition-all">
        
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black border border-white/20 flex items-center justify-center p-1 group-hover:border-amber-400 group-hover:scale-105 transition-all shadow-lg overflow-hidden">
            <Image
              src="/helios-logo.jpg"
              alt="DJS Helios Official Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>

          {/* DJS / HELIOS Stacked Typography */}
          <div className="flex flex-col font-helios justify-center leading-none">
            <span className="font-extrabold text-white text-xs sm:text-sm tracking-[0.2em] uppercase">
              DJS
            </span>
            <span className="font-black text-amber-400 text-base sm:text-lg tracking-[0.12em] uppercase mt-0.5 group-hover:text-amber-300 transition-colors">
              HELIOS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1.5 lg:gap-2">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold tracking-wide transition-all duration-200 ${
                  active
                    ? "text-amber-400 bg-white/10 shadow-[0_0_15px_rgba(242,184,75,0.25)] border border-amber-400/30"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1 left-3 right-3 h-0.5 bg-amber-400 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* For medium screens (md to xl), condensed desktop navigation */}
        <nav className="hidden md:flex xl:hidden items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-2 py-1 rounded-lg text-xs font-semibold tracking-tight transition-all ${
                  active
                    ? "text-amber-400 bg-white/10 border border-amber-400/30"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Button: Contact CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            href="/contact"
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-amber-500/30 active:scale-95"
          >
            Get In Touch
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 p-5 rounded-2xl bg-black/95 backdrop-blur-2xl border border-white/10 flex flex-col gap-2 shadow-2xl"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "text-amber-400 bg-white/10 font-bold border border-amber-400/20"
                      : "text-slate-200 hover:text-amber-300 hover:bg-white/5"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#F2B84B]" />}
                </Link>
              );
            })}
            <div className="pt-2 mt-1 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full block text-center py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-helios-midnight font-bold text-xs uppercase tracking-wider transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}