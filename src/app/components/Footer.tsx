import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { SITE_META } from "@/data/helios";

const FOOTER_ROUTES = [
  { label: "About", href: "/about" },
  { label: "Solar Editions", href: "/cars" },
  { label: "Subsystems", href: "/subsystems" },
  { label: "Team", href: "/team" },
  { label: "Achievements", href: "/legacy-achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const linkedInHref =
  SITE_META.socials.find((s) => s.name === "LinkedIn")?.href ??
  "https://www.linkedin.com/company/djs-helios/posts/?feedView=all";

const instagramHref =
  SITE_META.socials.find((s) => s.name === "Instagram")?.href ??
  "https://www.instagram.com/djs_helios/";

const FOOTER_SOCIALS = [
  {
    name: "LinkedIn",
    href: linkedInHref,
    logo: "/socials/linkedin.png",
  },
  {
    name: "Instagram",
    href: instagramHref,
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

const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE_META.email
)}`;

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-white/15">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-7 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/helios-icon.png"
                alt="DJS Helios solar car emblem"
                width={64}
                height={44}
                className="h-10 w-14 object-contain"
              />
              <span className="font-display font-bold uppercase text-[19px] tracking-[0.06em]">
                <span className="text-white">DJS</span>{" "}
                <span className="text-[#F2B84B]">Helios</span>
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-zinc-400 max-w-sm">
              Official student-run solar electric vehicle team of{" "}
              {SITE_META.college}, {SITE_META.city}. Designing, fabricating, and
              racing zero-emission solar cars since {SITE_META.founded}.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="section-eyebrow text-[#F2B84B] mb-4">Navigation</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-zinc-300 hover:text-[#F2B84B] transition-colors"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="section-eyebrow text-[#F2B84B]">
              Workshop &amp; Contact
            </h2>
            <p className="text-[14px] leading-relaxed text-zinc-400">
              {SITE_META.address}
            </p>
            <p>
              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Compose an email to ${SITE_META.email} in Gmail (opens in new tab)`}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-white hover:text-[#F2B84B] transition-colors"
              >
                <Mail
                  className="h-4 w-4 text-[#F2B84B] shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_META.email}</span>
              </a>
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] pt-1">
              {FOOTER_SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DJS Helios on ${s.name} (opens in new tab)`}
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-[#F2B84B] transition-colors"
                  >
                    <Image
                      src={s.logo}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                    <span>{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-zinc-500">
          <p>
            DJS Helios · {SITE_META.college}, {SITE_META.city}
          </p>
          <p className="text-zinc-300 font-medium">
            Solar Electric Is The Future · Engineered Since {SITE_META.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}