"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const quickLinks = [
    { name: "About", href: "/#about" },
    { name: "Vehicle", href: "/#vehicle" },
    { name: "Subteams", href: "/#subteams" },
    { name: "Timeline", href: "/#timeline" },
    { name: "Sponsors", href: "/#sponsors" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com/company/djs-helios", tag: "IN" },
    { name: "Instagram", href: "https://www.instagram.com/djs_helios/", tag: "IG" },
    { name: "Facebook", href: "https://www.facebook.com/DJSHelios/", tag: "FB" },
    { name: "X", href: "https://x.com/djs_helios", tag: "X" },
  ];

  return (
    <footer className="relative bg-[#070B14] border-t border-[#1B2A44] text-[#5E6E88] py-16 z-20">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 flex flex-col items-center text-center gap-7">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/helios-logo.jpg"
            alt="DJS Helios Logo"
            width={36}
            height={36}
            className="rounded-[10px] object-cover"
          />
          <span className="font-display font-bold text-white text-[18px] tracking-[-0.02em]">
            DJS <span className="text-[#FFC933]">HELIOS</span>
          </span>
        </Link>

        <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase tracking-[0.14em] text-[#2EE59D]">
          <span className="w-2 h-2 rounded-full bg-[#2EE59D]" />
          Go Green · Go Solar · Est. 2015
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[14px]">
          {quickLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[#9AA9C0] hover:text-[#FFC933] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="w-10 h-10 rounded-[10px] bg-[#0E1626] border border-[#1B2A44] hover:border-[#FFC933] font-mono-label text-[12px] text-[#9AA9C0] hover:text-[#FFC933] flex items-center justify-center transition-colors"
            >
              {social.tag}
            </a>
          ))}
        </div>

        <div className="pt-6 border-t border-[#1B2A44] w-full text-[13px] text-[#5E6E88] flex flex-col gap-1">
          <p>
            Dwarkadas J. Sanghvi College of Engineering (DJSCE), Vile Parle (W), Mumbai 400056 ·{" "}
            <a href="mailto:djshelios@gmail.com" className="text-[#FFC933] hover:underline">
              djshelios@gmail.com
            </a>
          </p>
          <p>© {new Date().getFullYear()} DJS Helios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
