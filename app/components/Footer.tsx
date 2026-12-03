"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Cars", href: "/cars" },
    { name: "Team", href: "/team" },
    { name: "Partners", href: "/partners" },
    { name: "Legacy & Achievements", href: "/legacy-achievements" },
    { name: "Contact Us", href: "/contact" },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/djs-helios",
      logo: "/socials/linkedin.png",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/djs_helios/",
      logo: "/socials/instagram.png",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/DJSHelios/",
      logo: "/socials/facebook.png",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/djs_helios",
      logo: "/socials/x.png",
    },
  ];

  return (
    <footer className="relative bg-black/90 border-t border-white/10 text-slate-300 pt-16 pb-12 overflow-hidden z-20">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-amber-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand & Mission Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3.5 group w-fit">
              <div className="relative w-11 h-11 rounded-full bg-black border border-white/20 flex items-center justify-center p-1 group-hover:border-amber-400 transition-all shadow-lg overflow-hidden">
                <Image
                  src="/helios-logo.jpg"
                  alt="DJS Helios Official Logo"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col font-helios justify-center leading-none">
                <span className="font-extrabold text-white text-base tracking-[0.2em] uppercase">
                  DJS
                </span>
                <span className="font-black text-amber-400 text-xl tracking-[0.12em] uppercase mt-0.5">
                  HELIOS
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md mt-2">
              The Official Electric Solar Vehicle Team of Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai. First student team ever to simultaneously hold both ESVC & IASC Asian Championship titles.
            </p>

            <div className="flex items-center gap-3 mt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Go Green, Go Solar
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
                Est. 2015
              </span>
            </div>
          </div>

          {/* Quick Pages Navigation (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2.5">
              Explore Pages
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-amber-400/50 group-hover:text-amber-400 transition-colors text-xs">
                      ›
                    </span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts & Address (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1 border-l-2 border-amber-400 pl-2.5">
              Headquarters
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dwarkadas J. Sanghvi College of Engineering (DJSCE),<br />
              No. U-15, J.V.P.D. Scheme, Bhaktivedanta Swami Marg,<br />
              Vile Parle (West), Mumbai 400056
            </p>

            <div className="text-xs text-slate-300 flex flex-col gap-1.5 mt-1 font-mono">
              <a
                href="mailto:djshelios@gmail.com"
                className="hover:text-amber-400 transition-colors flex items-center gap-2"
              >
                <span className="text-amber-400">✉</span> djshelios@gmail.com
              </a>
              <a
                href="tel:+919920960017"
                className="hover:text-amber-400 transition-colors flex items-center gap-2"
              >
                <span className="text-amber-400">📞</span> +91 99209 60017 (Captain)
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 mt-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-amber-400/60 hover:bg-white/10 flex items-center justify-center p-1.5 transition-all shadow-sm"
                  aria-label={social.name}
                >
                  <Image
                    src={social.logo}
                    alt={social.name}
                    width={20}
                    height={20}
                    className="object-contain filter brightness-90 hover:brightness-100"
                  />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} DJS Helios. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Engineered by <span className="text-amber-400 font-bold">DJS Helios Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
